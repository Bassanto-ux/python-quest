const c=`# Python Quest \u2014 ex\xE9cution du code de l'\xE9tudiant (dans le Web Worker Pyodide)
#
# S\xE9curit\xE9 (d\xE9fense en profondeur) :
#  1. Le code tourne dans un Web Worker : il n'a acc\xE8s ni \xE0 la page, ni \xE0 la progression, ni au stockage.
#  2. Les modules qui font le pont vers JavaScript (js, pyodide\u2026) sont refus\xE9s au code de l'\xE9tudiant.
#  3. Le worker coupe le r\xE9seau apr\xE8s le d\xE9marrage (voir py-worker.js).
#  4. Limites : taille du code, taille de la sortie, temps d'ex\xE9cution (c\xF4t\xE9 page, le worker est tu\xE9 apr\xE8s 8 s).
#  5. Chaque ex\xE9cution repart d'un espace de noms vide et d'un dossier temporaire neuf.
import ast, asyncio, builtins, importlib, io, json, os, sys, tempfile, traceback

_FICHIERS_ELEVE = {"<ton code>", "<tests>"}
_INTERDITS = {"js", "pyodide", "pyodide_js", "_pyodide", "micropip", "pyodide_http", "ctypes", "_ctypes"}
_MAX_CODE = 50_000
_MAX_SORTIE = 100_000

def _appel_eleve():
    f = sys._getframe(2)
    while f is not None and f.f_code.co_filename.startswith("<frozen importlib"):
        f = f.f_back
    return f is not None and f.f_code.co_filename in _FICHIERS_ELEVE

def _refus(nom):
    return ImportError(f"le module \xAB {nom} \xBB n'est pas autoris\xE9 dans Python Quest")

_import_reel = builtins.__import__
def _import_garde(name, globals=None, locals=None, fromlist=(), level=0):
    if level == 0 and name.split(".")[0] in _INTERDITS and _appel_eleve():
        raise _refus(name.split(".")[0])
    return _import_reel(name, globals, locals, fromlist, level)

_import_module_reel = importlib.import_module
def _import_module_garde(name, package=None):
    if name.split(".")[0] in _INTERDITS and _appel_eleve():
        raise _refus(name.split(".")[0])
    return _import_module_reel(name, package)

_BUILTINS = dict(vars(builtins))   # \xE9tat d'origine, remis apr\xE8s chaque ex\xE9cution
_MODULES = set(sys.modules)

def _remise_a_zero():
    b = vars(builtins)
    for k in [k for k in b if k not in _BUILTINS]:
        del b[k]
    b.update(_BUILTINS)
    for k in [k for k in sys.modules if k not in _MODULES]:
        sys.modules.pop(k, None)

class _Sortie(io.StringIO):
    def write(self, s):
        if self.tell() + len(s) > _MAX_SORTIE:
            raise RuntimeError("sortie trop longue (plus de 100 000 caract\xE8res) : v\xE9rifie tes boucles et tes print")
        return super().write(s)

def _input(prompt=""):
    sys.stdout.write(str(prompt))
    line = sys.stdin.readline()
    if not line:
        raise EOFError("plus d'entr\xE9e disponible : remplis le champ \xAB Entr\xE9es \xBB (une valeur par ligne)")
    line = line.rstrip("\\n")
    sys.stdout.write(line + "\\n")
    return line

def _where(e):
    if isinstance(e, SyntaxError) and e.filename == "<ton code>":
        return e.lineno
    line = None
    for fr in traceback.extract_tb(e.__traceback__):
        if fr.filename == "<ton code>":
            line = fr.lineno
    return line

def _err(stage, e):
    msg = e.msg if isinstance(e, SyntaxError) else str(e)
    return {"ok": False, "stage": stage, "type": type(e).__name__, "msg": msg, "line": _where(e)}

class _NoRun(ast.NodeTransformer):
    # asyncio.run(x) au niveau du module -> await x (le navigateur a d\xE9j\xE0 une boucle d'\xE9v\xE9nements)
    def visit_FunctionDef(self, n): return n
    def visit_AsyncFunctionDef(self, n): return n
    def visit_ClassDef(self, n): return n
    def visit_Lambda(self, n): return n
    def visit_Call(self, n):
        self.generic_visit(n)
        f = n.func
        if isinstance(f, ast.Attribute) and f.attr == "run" and isinstance(f.value, ast.Name) and f.value.id == "asyncio" and len(n.args) == 1:
            return ast.copy_location(ast.Await(n.args[0]), n)
        return n

async def _exec(src, name, ns):
    tree = ast.fix_missing_locations(_NoRun().visit(ast.parse(src, name)))
    c = compile(tree, name, "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
    r = eval(c, ns)
    if asyncio.iscoroutine(r):
        await r

async def _run(code, tests, stdin):
    if len(code) > _MAX_CODE:
        return json.dumps({"ok": False, "stage": "code", "type": "Limite", "msg": "code trop long (plus de 50 000 caract\xE8res)", "line": None, "out": ""}, ensure_ascii=False)
    os.chdir(tempfile.mkdtemp())
    out = _Sortie()
    old = sys.stdout, sys.stderr, sys.stdin, builtins.input, builtins.__import__, importlib.import_module
    sys.stdout = sys.stderr = out
    sys.stdin = io.StringIO((stdin or "")[:10_000])
    builtins.input = _input
    builtins.__import__ = _import_garde
    importlib.import_module = _import_module_garde
    ns = {"__name__": "__main__"}
    res = {"ok": True, "stage": "done"}
    try:
        try:
            await _exec(code, "<ton code>", ns)
        except BaseException as e:
            res = _err("code", e)
        if res["ok"] and tests:
            try:
                await _exec(tests, "<tests>", ns)
            except AssertionError as e:
                res = {"ok": False, "stage": "test", "type": "AssertionError", "msg": str(e) or "un test cach\xE9 a \xE9chou\xE9", "line": None}
            except BaseException as e:
                res = _err("test", e)
    finally:
        sys.stdout, sys.stderr, sys.stdin, builtins.input, builtins.__import__, importlib.import_module = old
        _remise_a_zero()
    res["out"] = out.getvalue()
    return json.dumps(res, ensure_ascii=False)
`,d=[new URL("./pyodide/",import.meta.url).href];let i=null;function u(){const n=()=>{throw new Error("r\xE9seau d\xE9sactiv\xE9 dans Python Quest")},e=[self,Object.getPrototypeOf(self)];typeof WorkerGlobalScope<"u"&&e.push(WorkerGlobalScope.prototype);for(const t of e)for(const s of["fetch","importScripts"])try{Object.defineProperty(t,s,{value:n,writable:!1,configurable:!1})}catch{}for(const t of["XMLHttpRequest","WebSocket","EventSource","WebTransport","indexedDB","caches","BroadcastChannel","Worker","SharedWorker"])try{Object.defineProperty(self,t,{value:void 0,writable:!1,configurable:!1})}catch{}}function f(){if(typeof caches>"u"||typeof fetch!="function")return;const n=fetch.bind(self);self.fetch=async(e,t)=>{try{const s=new URL(typeof e=="string"?e:e.url,self.location.href);if(s.origin===self.location.origin&&(!t||!t.method||t.method==="GET")){const r=await caches.match(s.href,{ignoreSearch:!0});if(r)return r}}catch{}return n(e,t)}}async function p(){f();let n=null,e=null;for(const s of d)try{n=await(await import(s+"pyodide.mjs")).loadPyodide({indexURL:s});break}catch(r){e=r}if(!n)throw e;await n.runPythonAsync(c),i=n.globals.get("_run");const t=n.runPython("import sys; sys.version.split()[0]");u(),postMessage({t:"ready",v:String(t)})}const _=p().catch(n=>postMessage({t:"fail",m:String(n)}));onmessage=async n=>{await _;const e=n.data||{},t=e.id;if(!i)return postMessage({t:"res",id:t,r:{ok:!1,stage:"code",type:"Moteur",msg:"",line:null,out:""}});const s=typeof e.code=="string"?e.code:"",r=typeof e.tests=="string"?e.tests:"",a=typeof e.stdin=="string"?e.stdin:"";let o;try{o=JSON.parse(await i(s,r,a))}catch(l){o={ok:!1,stage:"code",type:"Moteur",msg:String(l),line:null,out:""}}postMessage({t:"res",id:t,r:o})};
