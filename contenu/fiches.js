// Python Quest — généré depuis outils/fiches_src.py (ne pas modifier à la main)
window.FICHES={
 "fiches": [
  {
   "id": "premiers-pas",
   "retenir": [
    "`print()` affiche ; plusieurs valeurs séparées par des virgules sont séparées par un espace.",
    "`#` commence un commentaire : Python l'ignore.",
    "Une variable est un nom qui désigne une valeur ; on l'affecte avec `=`.",
    "Un nom de variable : lettres, chiffres, `_`, jamais de chiffre au début ; `age` et `Age` sont différents.",
    "`input()` renvoie toujours une chaîne : convertis avec `int()` ou `float()`."
   ],
   "memo": "nom = \"Awa\"\nage = 19\na, b = 1, 2\na, b = b, a   # échange\nprint(nom, age, a, b)",
   "sortie": "Awa 19 2 1",
   "pieges": [
    "`input()` + 3 provoque une erreur : `int(input()) + 3`.",
    "`2note = 5` est invalide : un nom ne commence pas par un chiffre."
   ],
   "termes": [
    "variable",
    "affectation",
    "commentaire",
    "print",
    "input"
   ]
  },
  {
   "id": "types",
   "retenir": [
    "Types de base : `int`, `float`, `str`, `bool`, et `None` pour « rien ».",
    "`type(x)` donne le type d'une valeur.",
    "`int()`, `float()`, `str()`, `bool()` convertissent ; `int(3.9)` coupe et donne 3.",
    "Valeurs fausses : `0`, `0.0`, `\"\"`, `[]`, `{}`, `None`. Tout le reste est vrai."
   ],
   "memo": "print(type(3.0).__name__, int(\"12\") + 1, str(7) + \"7\")\nprint(bool(0), bool(\"0\"), int(3.9))",
   "sortie": "float 13 77\nFalse True 3",
   "pieges": [
    "`int(\"3.5\")` lève `ValueError` : fais `int(float(\"3.5\"))`.",
    "`\"0\"` est une chaîne non vide, donc vraie."
   ],
   "termes": [
    "type",
    "int",
    "float",
    "str",
    "booleen",
    "none",
    "conversion"
   ]
  },
  {
   "id": "operateurs",
   "retenir": [
    "`/` donne toujours un float ; `//` division entière ; `%` reste ; `**` puissance.",
    "`x += 3` équivaut à `x = x + 3` (aussi `-=`, `*=`, `/=`…).",
    "Comparaisons `== != < > <= >=` → booléen ; on combine avec `and`, `or`, `not`.",
    "Ordre : `**`, puis `* / // %`, puis `+ -`, puis comparaisons, puis `not`, `and`, `or`."
   ],
   "memo": "print(7 / 2, 7 // 2, 7 % 2, 2 ** 3)\nn = 14\nprint(10 <= n < 20, n % 2 == 0 and n > 10)",
   "sortie": "3.5 3 1 8\nTrue True",
   "pieges": [
    "`=` affecte, `==` compare.",
    "`-2 ** 2` vaut -4 : la puissance passe avant le signe moins."
   ],
   "termes": [
    "operateur",
    "modulo",
    "division-entiere",
    "booleen",
    "expression"
   ]
  },
  {
   "id": "chaines",
   "retenir": [
    "Index de 0 à `len(s) - 1` ; `s[-1]` est le dernier caractère.",
    "Slicing `s[début:fin:pas]` : la fin est exclue ; `s[::-1]` inverse.",
    "Méthodes utiles : `upper`, `lower`, `strip`, `replace`, `split`, `join`, `find`, `count`.",
    "f-string : `f\"{nom} a {moy:.2f}\"` insère des valeurs formatées.",
    "Une chaîne est immuable : les méthodes renvoient une nouvelle chaîne."
   ],
   "memo": "s = \"Python\"\nprint(s[0], s[-1], s[1:4], s[::-1])\nprint(\"a-b\".split(\"-\"), \" \".join([\"un\", \"deux\"]))\nprint(f\"{3.14159:.2f}\")",
   "sortie": "P n yth nohtyP\n['a', 'b'] un deux\n3.14",
   "pieges": [
    "`s[0] = \"p\"` lève `TypeError` : une chaîne ne se modifie pas.",
    "`s.upper()` seul ne change pas `s` : écris `s = s.upper()`."
   ],
   "termes": [
    "chaine",
    "index",
    "slicing",
    "methode",
    "f-string",
    "concatenation",
    "immuable"
   ]
  },
  {
   "id": "conditions",
   "retenir": [
    "`if` / `elif` / `else` : Python s'arrête à la première condition vraie.",
    "Les deux-points `:` puis un bloc indenté de 4 espaces.",
    "Condition sur une ligne : `a if condition else b`.",
    "`match` / `case` (Python 3.10+) compare une valeur à plusieurs motifs ; `_` = par défaut."
   ],
   "memo": "note = 13\nif note >= 16:\n    m = \"Très bien\"\nelif note >= 10:\n    m = \"Admis\"\nelse:\n    m = \"Ajourné\"\nprint(m, \"majeur\" if 20 >= 18 else \"mineur\")",
   "sortie": "Admis majeur",
   "pieges": [
    "Oublier `:` après la condition : `SyntaxError`.",
    "Mettre les conditions larges en premier : `if note >= 10` avant `>= 16` masque la mention."
   ],
   "termes": [
    "condition",
    "indentation",
    "bloc",
    "booleen"
   ]
  },
  {
   "id": "for",
   "retenir": [
    "`for x in séquence:` parcourt chaque élément.",
    "`range(fin)`, `range(début, fin)`, `range(début, fin, pas)` : la fin est exclue.",
    "Accumuler : initialiser avant la boucle, mettre à jour dedans.",
    "`enumerate()` donne l'index et l'élément."
   ],
   "memo": "total = 0\nfor n in range(1, 5):\n    total += n\nprint(total, list(range(10, 0, -3)))\nfor i, c in enumerate(\"ab\"):\n    print(i, c)",
   "sortie": "10 [10, 7, 4, 1]\n0 a\n1 b",
   "pieges": [
    "`range(1, 5)` s'arrête à 4.",
    "Modifier une liste pendant qu'on la parcourt donne des résultats inattendus."
   ],
   "termes": [
    "boucle",
    "iteration",
    "range",
    "enumerate"
   ]
  },
  {
   "id": "while",
   "retenir": [
    "`while condition:` répète tant que la condition est vraie.",
    "Il faut faire évoluer la variable testée, sinon boucle infinie.",
    "`break` sort de la boucle ; `continue` passe au tour suivant.",
    "Le `else` d'une boucle s'exécute seulement s'il n'y a pas eu de `break`."
   ],
   "memo": "n = 1\nwhile n < 50:\n    n *= 3\nfor i in range(6):\n    if i == 4:\n        break\n    if i % 2:\n        continue\n    print(i, end=\" \")\nprint(n)",
   "sortie": "0 2 81",
   "pieges": [
    "`while True:` sans `break` ne s'arrête jamais.",
    "`continue` au mauvais endroit peut sauter la mise à jour du compteur."
   ],
   "termes": [
    "boucle",
    "break",
    "continue",
    "boucle-infinie"
   ]
  },
  {
   "id": "listes",
   "retenir": [
    "Une liste est ordonnée et modifiable : `L[0] = 5`.",
    "`append`, `insert`, `remove`, `pop` ajoutent ou retirent.",
    "`sort()` trie sur place et renvoie `None` ; `sorted(L)` renvoie une nouvelle liste.",
    "`b = a` ne copie pas : utilise `a.copy()` ou `a[:]`.",
    "`len`, `min`, `max`, `sum`, `in` fonctionnent sur les listes."
   ],
   "memo": "L = [3, 1, 2]\nL.append(5)\nx = L.pop()\nprint(sorted(L), L, x, 2 in L)\nc = L.copy()\nc.append(9)\nprint(L, c)",
   "sortie": "[1, 2, 3] [3, 1, 2] 5 True\n[3, 1, 2] [3, 1, 2, 9]",
   "pieges": [
    "`L = L.sort()` met `None` dans `L`.",
    "`L[len(L)]` lève `IndexError` : le dernier index est `len(L) - 1`."
   ],
   "termes": [
    "liste",
    "index",
    "slicing",
    "methode",
    "mutable",
    "reference"
   ]
  },
  {
   "id": "tuples-sets",
   "retenir": [
    "Tuple : comme une liste mais immuable ; c'est la virgule qui le crée : `(5,)`.",
    "Déballage : `x, y = (3, 4)`.",
    "Set : sans ordre ni doublon ; `in` très rapide.",
    "Opérations : `|` union, `&` intersection, `-` différence."
   ],
   "memo": "x, y = (3, 4)\nprint(x + y, type((5,)).__name__, type((5)).__name__)\na, b = {1, 2, 3}, {2, 3, 4}\nprint(sorted(a & b), sorted(a - b), sorted(set([5, 1, 5])))",
   "sortie": "7 tuple int\n[2, 3] [1] [1, 5]",
   "pieges": [
    "`{}` crée un dict vide, pas un set : utilise `set()`.",
    "Un set n'a pas d'index : `s[0]` lève `TypeError`."
   ],
   "termes": [
    "tuple",
    "set",
    "deballage",
    "immuable"
   ]
  },
  {
   "id": "dicts",
   "retenir": [
    "Un dict associe des clés uniques à des valeurs : `d[\"nom\"]`.",
    "`d.get(cle, defaut)` évite l'erreur `KeyError`.",
    "`keys()`, `values()`, `items()` pour parcourir.",
    "`del d[cle]` ou `d.pop(cle)` pour supprimer.",
    "Compter : `d[x] = d.get(x, 0) + 1`."
   ],
   "memo": "d = {\"nom\": \"Ali\", \"note\": 14}\nd[\"note\"] = 16\nprint(d.get(\"ville\", \"?\"), len(d))\nc = {}\nfor m in \"abca\":\n    c[m] = c.get(m, 0) + 1\nprint(c)",
   "sortie": "? 2\n{'a': 2, 'b': 1, 'c': 1}",
   "pieges": [
    "Une liste ne peut pas être une clé (elle est modifiable).",
    "Lire une clé absente avec `d[cle]` lève `KeyError`."
   ],
   "termes": [
    "dictionnaire",
    "cle",
    "keyerror"
   ]
  },
  {
   "id": "fonctions",
   "retenir": [
    "`def nom(params):` définit ; `return` renvoie une valeur et termine la fonction.",
    "Sans `return`, la fonction renvoie `None`.",
    "Paramètre par défaut : `def f(x, n=2)` ; argument nommé : `f(n=3, x=2)`.",
    "Renvoyer plusieurs valeurs = renvoyer un tuple.",
    "La docstring, juste sous le `def`, documente la fonction."
   ],
   "memo": "def puissance(x, n=2):\n    \"\"\"Renvoie x à la puissance n.\"\"\"\n    return x ** n\n\ndef min_max(L):\n    return min(L), max(L)\n\nprint(puissance(3), puissance(n=3, x=2), min_max([4, 9, 1]))",
   "sortie": "9 8 (1, 9)",
   "pieges": [
    "`print` dans une fonction n'est pas `return` : le résultat ne peut pas être réutilisé.",
    "Le code après `return` n'est jamais exécuté."
   ],
   "termes": [
    "fonction",
    "parametre",
    "argument",
    "return",
    "docstring",
    "none"
   ]
  },
  {
   "id": "portee-args",
   "retenir": [
    "Une variable créée dans une fonction est locale.",
    "`global` modifie une variable globale (à éviter : préfère `return`).",
    "`*args` regroupe les arguments positionnels en tuple ; `**kwargs` les nommés en dict.",
    "À l'appel, `*liste` et `**dict` déballent les arguments.",
    "Jamais de valeur par défaut modifiable : `L=None`, puis `if L is None: L = []`."
   ],
   "memo": "def somme(*n):\n    return sum(n)\n\ndef profil(**k):\n    return sorted(k)\n\ndef ajoute(x, L=None):\n    if L is None:\n        L = []\n    L.append(x)\n    return L\n\nprint(somme(1, 2, 3), profil(age=20, nom=\"Ali\"), ajoute(1), ajoute(2))",
   "sortie": "6 ['age', 'nom'] [1] [2]",
   "pieges": [
    "`def f(L=[])` partage la même liste entre tous les appels.",
    "Modifier une globale sans `global` crée une variable locale."
   ],
   "termes": [
    "portee",
    "variable-locale",
    "global",
    "args",
    "kwargs",
    "deballage"
   ]
  },
  {
   "id": "exceptions",
   "retenir": [
    "`try:` le code risqué ; `except TypeErreur:` la gestion.",
    "`as e` récupère le message ; `else` si aucune erreur ; `finally` toujours.",
    "Erreurs courantes : `ValueError`, `TypeError`, `ZeroDivisionError`, `IndexError`, `KeyError`, `NameError`.",
    "`raise` déclenche une erreur ; une exception perso hérite de `Exception`."
   ],
   "memo": "def lire(s):\n    try:\n        return int(s)\n    except ValueError:\n        return None\n    finally:\n        print(\"essai\", s)\n\nprint(lire(\"7\"), lire(\"abc\"))",
   "sortie": "essai 7\nessai abc\n7 None",
   "pieges": [
    "`except:` tout seul cache aussi les vraies erreurs : précise le type.",
    "Mettre trop de code dans le `try` rend l'erreur difficile à localiser."
   ],
   "termes": [
    "exception",
    "try-except",
    "raise",
    "traceback"
   ]
  },
  {
   "id": "fichiers",
   "retenir": [
    "`open(nom, mode)` : `\"r\"` lire, `\"w\"` écrire (efface), `\"a\"` ajouter.",
    "`with open(...) as f:` ferme le fichier automatiquement.",
    "Précise `encoding=\"utf-8\"` pour les accents.",
    "On peut boucler directement sur un fichier, ligne par ligne.",
    "`json.dump` / `json.load` sauvegardent et relisent dicts et listes."
   ],
   "memo": "import json\nwith open(\"n.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Ali;14\\nAwa;17\\n\")\nwith open(\"n.txt\", encoding=\"utf-8\") as f:\n    print([l.strip().split(\";\")[0] for l in f])\nprint(json.dumps({\"a\": [1, 2]}))",
   "sortie": "['Ali', 'Awa']\n{\"a\": [1, 2]}",
   "pieges": [
    "Le mode `\"w\"` efface le contenu existant.",
    "Chaque ligne lue garde son `\\n` : utilise `strip()`."
   ],
   "termes": [
    "fichier",
    "mode-ouverture",
    "with",
    "json"
   ]
  },
  {
   "id": "modules",
   "retenir": [
    "`import math`, `from random import randint`, `import datetime as dt`.",
    "La bibliothèque standard est fournie : `math`, `random`, `datetime`, `json`, `statistics`…",
    "Tout fichier `.py` est un module importable.",
    "`if __name__ == \"__main__\":` ne s'exécute que si le fichier est lancé directement.",
    "`pip install nom` (dans le terminal) installe un paquet externe."
   ],
   "memo": "import math\nfrom statistics import mean\nprint(math.sqrt(16), math.floor(2.7), mean([10, 12, 17]))\nprint(__name__)",
   "sortie": "4.0 2 13\n__main__",
   "pieges": [
    "Nommer ton fichier `random.py` cache le vrai module `random`.",
    "`pip` se tape dans le terminal, pas dans Python."
   ],
   "termes": [
    "module",
    "import",
    "bibliotheque-standard",
    "pip",
    "name-main"
   ]
  },
  {
   "id": "comprehensions",
   "retenir": [
    "`[expr for x in it if cond]` construit une liste en une ligne.",
    "Même idée pour les dicts `{k: v for …}` et les sets `{x for …}`.",
    "`zip(a, b)` parcourt en parallèle et s'arrête au plus court.",
    "`any(...)`, `all(...)`, `sum(...)` avec une condition."
   ],
   "memo": "print([x * x for x in range(5) if x % 2 == 0])\nprint({n: len(n) for n in [\"ali\", \"awa\"]})\nprint(dict(zip([\"a\", \"b\"], [1, 2])), any(x > 3 for x in [1, 5]))",
   "sortie": "[0, 4, 16]\n{'ali': 3, 'awa': 3}\n{'a': 1, 'b': 2} True",
   "pieges": [
    "Une compréhension trop longue devient illisible : préfère alors une boucle.",
    "`{}` vide est un dict, pas un set."
   ],
   "termes": [
    "comprehension",
    "zip",
    "enumerate"
   ]
  },
  {
   "id": "classes",
   "retenir": [
    "Une classe est un plan ; un objet (instance) est créé à partir d'elle.",
    "`__init__` initialise les attributs ; `self` désigne l'objet.",
    "Les méthodes ont toujours `self` en premier paramètre.",
    "Attribut de classe : partagé par toutes les instances.",
    "`_attr` = interne par convention ; `__attr` = nom protégé."
   ],
   "memo": "class Compte:\n    nb = 0\n    def __init__(self, titulaire):\n        self.titulaire = titulaire\n        self.solde = 0\n        Compte.nb += 1\n    def deposer(self, m):\n        self.solde += m\n\nc = Compte(\"Awa\")\nc.deposer(500)\nprint(c.titulaire, c.solde, Compte.nb)",
   "sortie": "Awa 500 1",
   "pieges": [
    "Oublier `self` dans la définition d'une méthode : `TypeError` à l'appel.",
    "Écrire `solde += m` au lieu de `self.solde += m`."
   ],
   "termes": [
    "classe",
    "objet",
    "attribut",
    "methode",
    "self",
    "init"
   ]
  },
  {
   "id": "heritage",
   "retenir": [
    "`class Fille(Mere):` hérite des attributs et méthodes.",
    "Redéfinir une méthode la remplace pour la classe fille.",
    "`super().__init__(...)` appelle le constructeur de la mère.",
    "Polymorphisme : même méthode, comportement propre à chaque classe.",
    "`isinstance(obj, Classe)` tient compte de l'héritage."
   ],
   "memo": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def parler(self):\n        return \"...\"\n\nclass Chat(Animal):\n    def parler(self):\n        return self.nom + \" : Miaou\"\n\nfor a in [Animal(\"X\"), Chat(\"Tom\")]:\n    print(a.parler(), isinstance(a, Animal))",
   "sortie": "... True\nTom : Miaou True",
   "pieges": [
    "Oublier `super().__init__()` : les attributs de la mère n'existent pas.",
    "Hériter juste pour réutiliser du code : vérifie que « est un » a du sens."
   ],
   "termes": [
    "heritage",
    "super",
    "polymorphisme",
    "isinstance"
   ]
  },
  {
   "id": "magiques",
   "retenir": [
    "`__str__` : ce qu'affiche `print(obj)`.",
    "`__add__` pour `+`, `__eq__` pour `==`, `__lt__` pour `<`, `__len__` pour `len()`.",
    "`@property` : une méthode lue comme un attribut, avec contrôle à l'écriture (`@x.setter`).",
    "`@classmethod` reçoit `cls` ; `@staticmethod` ne reçoit ni objet ni classe."
   ],
   "memo": "class Argent:\n    def __init__(self, m):\n        self.m = m\n    def __add__(self, o):\n        return Argent(self.m + o.m)\n    def __str__(self):\n        return f\"{self.m} GNF\"\n\nprint(Argent(500) + Argent(250))",
   "sortie": "750 GNF",
   "pieges": [
    "`__add__` doit renvoyer un nouvel objet, pas `None`.",
    "Une `property` et un attribut du même nom : stocke la valeur dans `self._nom`."
   ],
   "termes": [
    "methode-speciale",
    "property",
    "classmethod",
    "staticmethod"
   ]
  },
  {
   "id": "fonctionnel",
   "retenir": [
    "Les fonctions sont des objets : on les range et on les passe en argument.",
    "`lambda x: x * 2` : fonction anonyme d'une seule expression.",
    "`sorted(L, key=...)`, `max(L, key=...)` trient selon un critère.",
    "`map` applique, `filter` sélectionne (souvent remplaçables par une compréhension).",
    "Closure : une fonction interne se souvient des variables de sa fonction mère ; `nonlocal` pour les modifier."
   ],
   "memo": "etus = [(\"Ali\", 12), (\"Awa\", 17)]\nprint(max(etus, key=lambda e: e[1])[0])\nprint(list(map(str.upper, [\"a\", \"b\"])), list(filter(lambda x: x > 1, [1, 2, 3])))\ndef mult(n):\n    return lambda x: x * n\nprint(mult(3)(5))",
   "sortie": "Awa\n['A', 'B'] [2, 3]\n15",
   "pieges": [
    "`map` et `filter` renvoient un itérateur : `list(...)` pour voir le résultat.",
    "Une lambda trop longue : écris plutôt un `def`."
   ],
   "termes": [
    "lambda",
    "map-filter",
    "closure",
    "fonction"
   ]
  },
  {
   "id": "generateurs",
   "retenir": [
    "`iter()` crée un itérateur ; `next()` donne l'élément suivant.",
    "Une fonction avec `yield` est un générateur : elle produit les valeurs à la demande.",
    "Un générateur peut être infini et prend très peu de mémoire.",
    "Expression génératrice : `(x * x for x in ...)`.",
    "Un générateur ne se parcourt qu'une seule fois."
   ],
   "memo": "def compte(n):\n    while n > 0:\n        yield n\n        n -= 1\n\ng = compte(3)\nprint(next(g), list(g), list(g))\nprint(sum(x * x for x in range(4)))",
   "sortie": "3 [2, 1] []\n14",
   "pieges": [
    "Réutiliser un générateur déjà parcouru donne une séquence vide.",
    "`return` dans un générateur l'arrête."
   ],
   "termes": [
    "iterateur",
    "generateur",
    "yield"
   ]
  },
  {
   "id": "decorateurs",
   "retenir": [
    "Un décorateur prend une fonction et renvoie une fonction modifiée.",
    "`@deco` au-dessus d'un `def` équivaut à `f = deco(f)`.",
    "Le wrapper accepte `*args, **kwargs` pour fonctionner avec toute fonction.",
    "`functools.wraps` garde le nom et la doc de la fonction d'origine.",
    "Décorateur paramétré = une fonction qui renvoie un décorateur."
   ],
   "memo": "import functools\n\ndef double(f):\n    @functools.wraps(f)\n    def w(*a, **k):\n        return 2 * f(*a, **k)\n    return w\n\n@double\ndef cinq():\n    return 5\n\nprint(cinq(), cinq.__name__)",
   "sortie": "10 cinq",
   "pieges": [
    "Oublier `return wrapper` : la fonction décorée devient `None`.",
    "Oublier `return` dans le wrapper : le résultat est perdu."
   ],
   "termes": [
    "decorateur",
    "wraps",
    "closure"
   ]
  },
  {
   "id": "contextes",
   "retenir": [
    "`with` garantit la libération d'une ressource, même en cas d'erreur.",
    "Classe : `__enter__` à l'entrée, `__exit__` à la sortie.",
    "Si `__exit__` renvoie `True`, l'exception est étouffée.",
    "`@contextmanager` : un générateur avec un seul `yield` (avant = entrée, après = sortie)."
   ],
   "memo": "from contextlib import contextmanager\n\n@contextmanager\ndef balise(n):\n    print(f\"<{n}>\")\n    yield\n    print(f\"</{n}>\")\n\nwith balise(\"p\"):\n    print(\"texte\")",
   "sortie": "<p>\ntexte\n</p>",
   "pieges": [
    "Avec `@contextmanager`, une erreur dans le bloc saute le code après `yield` : utilise `try/finally`.",
    "Renvoyer `True` dans `__exit__` cache les erreurs par accident."
   ],
   "termes": [
    "gestionnaire-de-contexte",
    "with"
   ]
  },
  {
   "id": "typage",
   "retenir": [
    "Annotations : `def f(x: int) -> str:` ; Python ne les vérifie pas à l'exécution.",
    "Types courants : `list[int]`, `dict[str, float]`, `int | None`.",
    "`mypy` et les éditeurs utilisent les annotations pour trouver les erreurs.",
    "`@dataclass` génère `__init__`, `__repr__` et `__eq__`.",
    "Liste par défaut : `field(default_factory=list)` ; `frozen=True` rend immuable."
   ],
   "memo": "from dataclasses import dataclass, field\n\n@dataclass\nclass Produit:\n    nom: str\n    prix: float\n    tags: list[str] = field(default_factory=list)\n\np = Produit(\"Riz\", 500)\nprint(p, p == Produit(\"Riz\", 500))",
   "sortie": "Produit(nom='Riz', prix=500, tags=[]) True",
   "pieges": [
    "`tags: list = []` dans une dataclass lève une erreur : `default_factory`.",
    "Une annotation fausse ne plante pas : elle trompe seulement le lecteur."
   ],
   "termes": [
    "annotation",
    "dataclass"
   ]
  },
  {
   "id": "collections",
   "retenir": [
    "`Counter` compte ; `most_common(n)` donne les plus fréquents.",
    "`defaultdict(list)` crée une valeur par défaut pour toute clé absente.",
    "`namedtuple` : tuple avec des noms de champs.",
    "`deque` : ajout et retrait rapides aux deux bouts.",
    "`itertools` : `chain`, `product`, `combinations`, `permutations`."
   ],
   "memo": "from collections import Counter, defaultdict\nfrom itertools import combinations\nprint(Counter(\"banane\").most_common(1))\ng = defaultdict(list)\ng[\"L1\"].append(\"Awa\")\nprint(dict(g), len(list(combinations(\"abcd\", 2))))",
   "sortie": "[('a', 2)]\n{'L1': ['Awa']} 6",
   "pieges": [
    "Lire une clé absente d'un `defaultdict` la crée.",
    "`list.insert(0, x)` est lent sur une grande liste : utilise `deque.appendleft`."
   ],
   "termes": [
    "counter",
    "defaultdict",
    "deque",
    "itertools"
   ]
  },
  {
   "id": "recursion",
   "retenir": [
    "Une fonction récursive s'appelle elle-même.",
    "Toujours un cas de base qui arrête les appels.",
    "Limite par défaut : environ 1000 appels, puis `RecursionError`.",
    "`@lru_cache` mémorise les résultats (mémoïsation).",
    "Complexité : `in` sur une liste est O(n), sur un set ou un dict O(1) en moyenne."
   ],
   "memo": "from functools import lru_cache\n\ndef fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fact(5), fib(50))",
   "sortie": "120 12586269025",
   "pieges": [
    "Pas de cas de base : `RecursionError`.",
    "Fibonacci récursif sans cache devient extrêmement lent."
   ],
   "termes": [
    "recursion",
    "cas-de-base",
    "memoisation",
    "complexite"
   ]
  },
  {
   "id": "asyncio",
   "retenir": [
    "L'asynchrone sert quand on attend beaucoup (réseau, disque).",
    "`async def` crée une coroutine ; `await` attend sans bloquer.",
    "`asyncio.run(main())` lance le programme.",
    "`asyncio.gather(...)` lance plusieurs coroutines en même temps.",
    "Dans du code async : `await asyncio.sleep()`, jamais `time.sleep()`."
   ],
   "memo": "import asyncio\n\nasync def double(x):\n    await asyncio.sleep(0)\n    return 2 * x\n\nasync def main():\n    return await asyncio.gather(double(1), double(2))\n\nprint(asyncio.run(main()))",
   "sortie": "[2, 4]",
   "pieges": [
    "Appeler une coroutine sans `await` ne l'exécute pas.",
    "`time.sleep()` bloque toutes les tâches."
   ],
   "termes": [
    "coroutine",
    "async-await",
    "gather"
   ]
  },
  {
   "id": "pro",
   "retenir": [
    "`assert condition` lève `AssertionError` si elle est fausse.",
    "pytest : fonctions `test_...` dans des fichiers `test_*.py`, puis `pytest`.",
    "PEP 8 : 4 espaces, `snake_case` (variables, fonctions), `PascalCase` (classes), `MAJUSCULES` (constantes).",
    "Environnement virtuel : `python -m venv .venv` puis `pip install`.",
    "`pip freeze > requirements.txt` liste les paquets du projet."
   ],
   "memo": "TAUX = 0.05\n\ndef interets(montant):\n    return montant * TAUX\n\nassert interets(100) == 5.0\nprint(\"tests OK\")",
   "sortie": "tests OK",
   "pieges": [
    "Comparer des floats avec `==` peut échouer : `abs(a - b) < 1e-9`.",
    "Installer les paquets hors environnement virtuel mélange les projets."
   ],
   "termes": [
    "assert",
    "test-unitaire",
    "pep8",
    "environnement-virtuel"
   ]
  }
 ],
 "gloss": [
  {
   "k": "affectation",
   "t": "Affectation",
   "d": "Donner une valeur à une variable avec le signe `=`.",
   "ex": "age = 19",
   "ch": "premiers-pas"
  },
  {
   "k": "annotation",
   "t": "Annotation de type",
   "d": "Indication du type attendu d'un paramètre ou d'un résultat. Python ne la vérifie pas à l'exécution.",
   "ex": "def f(x: int) -> str: ...",
   "ch": "typage"
  },
  {
   "k": "args",
   "t": "*args",
   "d": "Paramètre qui regroupe un nombre variable d'arguments positionnels dans un tuple.",
   "ex": "def somme(*args): return sum(args)",
   "ch": "portee-args"
  },
  {
   "k": "argument",
   "t": "Argument",
   "d": "Valeur donnée à une fonction au moment de l'appel.",
   "ex": "aire(3, 4)  # 3 et 4 sont les arguments",
   "ch": "fonctions"
  },
  {
   "k": "assert",
   "t": "assert",
   "d": "Vérifie qu'une condition est vraie ; sinon lève `AssertionError`. Sert à tester son code.",
   "ex": "assert 2 + 2 == 4",
   "ch": "pro"
  },
  {
   "k": "async-await",
   "t": "async / await",
   "d": "`async def` crée une coroutine ; `await` attend son résultat sans bloquer les autres tâches.",
   "ex": "async def f(): await asyncio.sleep(1)",
   "ch": "asyncio"
  },
  {
   "k": "gather",
   "t": "asyncio.gather",
   "d": "Lance plusieurs coroutines en même temps et renvoie leurs résultats dans l'ordre.",
   "ex": "await asyncio.gather(a(), b())",
   "ch": "asyncio"
  },
  {
   "k": "attribut",
   "t": "Attribut",
   "d": "Variable attachée à un objet ou à une classe, lue avec un point.",
   "ex": "self.solde = 0",
   "ch": "classes"
  },
  {
   "k": "bibliotheque-standard",
   "t": "Bibliothèque standard",
   "d": "Ensemble des modules livrés avec Python : math, random, json, datetime, os…",
   "ex": "import random",
   "ch": "modules"
  },
  {
   "k": "bloc",
   "t": "Bloc",
   "d": "Groupe de lignes indentées de la même façon, après une ligne qui finit par `:`.",
   "ex": "if x > 0:\n    print(\"positif\")",
   "ch": "conditions"
  },
  {
   "k": "booleen",
   "t": "Booléen (bool)",
   "d": "Valeur de vérité : `True` ou `False`. Résultat des comparaisons.",
   "ex": "majeur = age >= 18",
   "ch": "types"
  },
  {
   "k": "boucle",
   "t": "Boucle",
   "d": "Structure qui répète un bloc : `for` (pour chaque élément) ou `while` (tant que).",
   "ex": "for i in range(3): print(i)",
   "ch": "for"
  },
  {
   "k": "boucle-infinie",
   "t": "Boucle infinie",
   "d": "Boucle dont la condition ne devient jamais fausse : le programme ne s'arrête pas.",
   "ex": "while True: pass",
   "ch": "while"
  },
  {
   "k": "break",
   "t": "break",
   "d": "Sort immédiatement de la boucle en cours.",
   "ex": "if trouve: break",
   "ch": "while"
  },
  {
   "k": "cas-de-base",
   "t": "Cas de base",
   "d": "Condition qui arrête une fonction récursive sans nouvel appel.",
   "ex": "if n <= 1: return 1",
   "ch": "recursion"
  },
  {
   "k": "chaine",
   "t": "Chaîne de caractères (str)",
   "d": "Texte entre guillemets. Immuable : on ne modifie pas un caractère.",
   "ex": "nom = \"Conakry\"",
   "ch": "chaines"
  },
  {
   "k": "classe",
   "t": "Classe",
   "d": "Plan qui décrit les attributs et les méthodes d'un type d'objet.",
   "ex": "class Etudiant: ...",
   "ch": "classes"
  },
  {
   "k": "classmethod",
   "t": "@classmethod",
   "d": "Méthode qui reçoit la classe (`cls`) au lieu de l'objet ; sert souvent à créer des objets autrement.",
   "ex": "@classmethod\ndef depuis_texte(cls, s): ...",
   "ch": "magiques"
  },
  {
   "k": "cle",
   "t": "Clé",
   "d": "Identifiant unique qui donne accès à une valeur dans un dictionnaire.",
   "ex": "d[\"nom\"]",
   "ch": "dicts"
  },
  {
   "k": "closure",
   "t": "Closure (fermeture)",
   "d": "Fonction interne qui se souvient des variables de la fonction qui l'a créée.",
   "ex": "def mult(n): return lambda x: x * n",
   "ch": "fonctionnel"
  },
  {
   "k": "commentaire",
   "t": "Commentaire",
   "d": "Texte ignoré par Python, après `#`, pour expliquer le code.",
   "ex": "# calcul de la moyenne",
   "ch": "premiers-pas"
  },
  {
   "k": "complexite",
   "t": "Complexité",
   "d": "Façon dont le temps d'un algorithme grandit avec la taille des données : O(1), O(n), O(n log n)…",
   "ex": "x in mon_set  # O(1) en moyenne",
   "ch": "recursion"
  },
  {
   "k": "comprehension",
   "t": "Compréhension",
   "d": "Écriture courte pour construire une liste, un dict ou un set à partir d'une boucle.",
   "ex": "[x * 2 for x in range(5)]",
   "ch": "comprehensions"
  },
  {
   "k": "concatenation",
   "t": "Concaténation",
   "d": "Mettre deux chaînes bout à bout avec `+`.",
   "ex": "\"Py\" + \"thon\"",
   "ch": "chaines"
  },
  {
   "k": "condition",
   "t": "Condition",
   "d": "Expression vraie ou fausse qui décide si un bloc s'exécute.",
   "ex": "if note >= 10:",
   "ch": "conditions"
  },
  {
   "k": "continue",
   "t": "continue",
   "d": "Passe directement au tour suivant de la boucle.",
   "ex": "if x < 0: continue",
   "ch": "while"
  },
  {
   "k": "conversion",
   "t": "Conversion",
   "d": "Transformer une valeur d'un type en un autre avec `int()`, `float()`, `str()`, `bool()`.",
   "ex": "int(\"12\")",
   "ch": "types"
  },
  {
   "k": "coroutine",
   "t": "Coroutine",
   "d": "Fonction déclarée avec `async def`, qui peut se mettre en pause avec `await`.",
   "ex": "async def tache(): ...",
   "ch": "asyncio"
  },
  {
   "k": "counter",
   "t": "Counter",
   "d": "Dictionnaire spécial du module collections qui compte les éléments.",
   "ex": "Counter(\"banane\")",
   "ch": "collections"
  },
  {
   "k": "dataclass",
   "t": "@dataclass",
   "d": "Décorateur qui génère automatiquement `__init__`, `__repr__` et `__eq__` à partir des champs.",
   "ex": "@dataclass\nclass Point:\n    x: int\n    y: int",
   "ch": "typage"
  },
  {
   "k": "deballage",
   "t": "Déballage",
   "d": "Répartir les éléments d'une séquence dans plusieurs variables, ou des arguments avec `*` et `**`.",
   "ex": "x, y = (3, 4)",
   "ch": "tuples-sets"
  },
  {
   "k": "decorateur",
   "t": "Décorateur",
   "d": "Fonction qui modifie une autre fonction ; s'écrit `@nom` au-dessus du `def`.",
   "ex": "@functools.lru_cache\ndef f(n): ...",
   "ch": "decorateurs"
  },
  {
   "k": "defaultdict",
   "t": "defaultdict",
   "d": "Dictionnaire qui crée une valeur par défaut pour toute clé absente.",
   "ex": "defaultdict(list)",
   "ch": "collections"
  },
  {
   "k": "deque",
   "t": "deque",
   "d": "File à double extrémité : ajout et retrait rapides des deux côtés.",
   "ex": "q.appendleft(0)",
   "ch": "collections"
  },
  {
   "k": "dictionnaire",
   "t": "Dictionnaire (dict)",
   "d": "Collection de paires clé : valeur. Les clés sont uniques.",
   "ex": "{\"nom\": \"Ali\", \"age\": 20}",
   "ch": "dicts"
  },
  {
   "k": "division-entiere",
   "t": "Division entière",
   "d": "Opérateur `//` : garde seulement la partie entière du quotient.",
   "ex": "7 // 2  # 3",
   "ch": "operateurs"
  },
  {
   "k": "docstring",
   "t": "Docstring",
   "d": "Chaîne placée juste sous un `def` ou une `class` pour la documenter.",
   "ex": "def f():\n    \"\"\"Explique f.\"\"\"",
   "ch": "fonctions"
  },
  {
   "k": "set",
   "t": "Ensemble (set)",
   "d": "Collection sans ordre et sans doublon.",
   "ex": "{1, 2, 3}",
   "ch": "tuples-sets"
  },
  {
   "k": "enumerate",
   "t": "enumerate",
   "d": "Donne l'index et l'élément à chaque tour de boucle.",
   "ex": "for i, x in enumerate(L): ...",
   "ch": "for"
  },
  {
   "k": "environnement-virtuel",
   "t": "Environnement virtuel",
   "d": "Dossier isolé contenant les paquets d'un seul projet.",
   "ex": "python -m venv .venv",
   "ch": "pro"
  },
  {
   "k": "exception",
   "t": "Exception",
   "d": "Erreur qui survient pendant l'exécution et qu'on peut gérer avec try / except.",
   "ex": "ZeroDivisionError",
   "ch": "exceptions"
  },
  {
   "k": "expression",
   "t": "Expression",
   "d": "Morceau de code qui produit une valeur.",
   "ex": "2 * (3 + 4)",
   "ch": "operateurs"
  },
  {
   "k": "f-string",
   "t": "f-string",
   "d": "Chaîne préfixée par `f` dans laquelle les accolades sont remplacées par des valeurs.",
   "ex": "f\"{nom} a {age} ans\"",
   "ch": "chaines"
  },
  {
   "k": "fichier",
   "t": "Fichier",
   "d": "Données stockées sur le disque, lues ou écrites avec `open()`.",
   "ex": "open(\"notes.txt\")",
   "ch": "fichiers"
  },
  {
   "k": "float",
   "t": "float",
   "d": "Nombre décimal, écrit avec un point.",
   "ex": "3.14",
   "ch": "types"
  },
  {
   "k": "fonction",
   "t": "Fonction",
   "d": "Bloc de code nommé et réutilisable, défini avec `def`.",
   "ex": "def carre(x): return x * x",
   "ch": "fonctions"
  },
  {
   "k": "wraps",
   "t": "functools.wraps",
   "d": "Décorateur qui garde le nom et la doc de la fonction d'origine dans un wrapper.",
   "ex": "@functools.wraps(f)",
   "ch": "decorateurs"
  },
  {
   "k": "generateur",
   "t": "Générateur",
   "d": "Fonction avec `yield` qui produit ses valeurs une par une, à la demande.",
   "ex": "def g():\n    yield 1",
   "ch": "generateurs"
  },
  {
   "k": "gestionnaire-de-contexte",
   "t": "Gestionnaire de contexte",
   "d": "Objet utilisable avec `with`, qui prépare puis libère une ressource.",
   "ex": "with open(\"f.txt\") as f: ...",
   "ch": "contextes"
  },
  {
   "k": "global",
   "t": "global",
   "d": "Mot-clé qui permet de modifier une variable globale depuis une fonction.",
   "ex": "global compteur",
   "ch": "portee-args"
  },
  {
   "k": "heritage",
   "t": "Héritage",
   "d": "Une classe fille reçoit les attributs et méthodes de sa classe mère.",
   "ex": "class Chat(Animal): ...",
   "ch": "heritage"
  },
  {
   "k": "immuable",
   "t": "Immuable",
   "d": "Qui ne peut pas être modifié après sa création : str, tuple, int…",
   "ex": "t = (1, 2)  # t[0] = 5 impossible",
   "ch": "tuples-sets"
  },
  {
   "k": "import",
   "t": "import",
   "d": "Charge un module pour utiliser son contenu.",
   "ex": "from math import sqrt",
   "ch": "modules"
  },
  {
   "k": "indentation",
   "t": "Indentation",
   "d": "Décalage du début des lignes (4 espaces) qui définit les blocs en Python.",
   "ex": "if ok:\n    print(\"dans le bloc\")",
   "ch": "conditions"
  },
  {
   "k": "index",
   "t": "Index",
   "d": "Position d'un élément dans une séquence ; commence à 0. Les négatifs partent de la fin.",
   "ex": "L[0], L[-1]",
   "ch": "chaines"
  },
  {
   "k": "init",
   "t": "__init__",
   "d": "Méthode appelée automatiquement à la création d'un objet (constructeur).",
   "ex": "def __init__(self, nom): ...",
   "ch": "classes"
  },
  {
   "k": "input",
   "t": "input",
   "d": "Lit ce que l'utilisateur tape et le renvoie sous forme de chaîne.",
   "ex": "nom = input(\"Nom ? \")",
   "ch": "premiers-pas"
  },
  {
   "k": "int",
   "t": "int",
   "d": "Nombre entier, positif ou négatif.",
   "ex": "42",
   "ch": "types"
  },
  {
   "k": "isinstance",
   "t": "isinstance",
   "d": "Vérifie si un objet est d'une classe donnée, héritage compris.",
   "ex": "isinstance(c, Animal)",
   "ch": "heritage"
  },
  {
   "k": "iterateur",
   "t": "Itérateur",
   "d": "Objet qui donne les éléments un par un avec `next()`.",
   "ex": "it = iter([1, 2]); next(it)",
   "ch": "generateurs"
  },
  {
   "k": "iteration",
   "t": "Itération",
   "d": "Un tour de boucle.",
   "ex": "for x in L:  # une itération par élément",
   "ch": "for"
  },
  {
   "k": "itertools",
   "t": "itertools",
   "d": "Module d'outils de combinaison : chain, product, combinations, permutations…",
   "ex": "combinations(\"abc\", 2)",
   "ch": "collections"
  },
  {
   "k": "json",
   "t": "JSON",
   "d": "Format texte pour enregistrer et échanger des dicts et des listes.",
   "ex": "json.dumps({\"a\": 1})",
   "ch": "fichiers"
  },
  {
   "k": "keyerror",
   "t": "KeyError",
   "d": "Erreur levée quand on lit une clé qui n'existe pas dans un dictionnaire.",
   "ex": "{}[\"x\"]",
   "ch": "dicts"
  },
  {
   "k": "kwargs",
   "t": "**kwargs",
   "d": "Paramètre qui regroupe les arguments nommés supplémentaires dans un dictionnaire.",
   "ex": "def f(**kwargs): print(kwargs)",
   "ch": "portee-args"
  },
  {
   "k": "lambda",
   "t": "lambda",
   "d": "Fonction anonyme d'une seule expression.",
   "ex": "lambda x: x * 2",
   "ch": "fonctionnel"
  },
  {
   "k": "liste",
   "t": "Liste (list)",
   "d": "Collection ordonnée et modifiable d'éléments, entre crochets.",
   "ex": "[10, 20, 30]",
   "ch": "listes"
  },
  {
   "k": "map-filter",
   "t": "map / filter",
   "d": "`map` applique une fonction à chaque élément ; `filter` garde ceux qui passent un test.",
   "ex": "list(map(str.upper, L))",
   "ch": "fonctionnel"
  },
  {
   "k": "memoisation",
   "t": "Mémoïsation",
   "d": "Garder en mémoire les résultats déjà calculés pour ne pas les recalculer.",
   "ex": "@lru_cache\ndef fib(n): ...",
   "ch": "recursion"
  },
  {
   "k": "methode",
   "t": "Méthode",
   "d": "Fonction attachée à un objet, appelée avec un point.",
   "ex": "\"abc\".upper()",
   "ch": "classes"
  },
  {
   "k": "methode-speciale",
   "t": "Méthode spéciale",
   "d": "Méthode entourée de doubles soulignés (`__add__`, `__str__`…) appelée par Python pour un opérateur ou une fonction.",
   "ex": "def __str__(self): ...",
   "ch": "magiques"
  },
  {
   "k": "mode-ouverture",
   "t": "Mode d'ouverture",
   "d": "`\"r\"` lire, `\"w\"` écrire en effaçant, `\"a\"` ajouter à la fin.",
   "ex": "open(\"log.txt\", \"a\")",
   "ch": "fichiers"
  },
  {
   "k": "module",
   "t": "Module",
   "d": "Fichier Python dont on peut importer les fonctions et les classes.",
   "ex": "import math",
   "ch": "modules"
  },
  {
   "k": "modulo",
   "t": "Modulo",
   "d": "Opérateur `%` : donne le reste d'une division entière.",
   "ex": "7 % 3  # 1",
   "ch": "operateurs"
  },
  {
   "k": "mutable",
   "t": "Mutable",
   "d": "Qui peut être modifié après sa création : list, dict, set.",
   "ex": "L.append(4)",
   "ch": "listes"
  },
  {
   "k": "name-main",
   "t": "__name__ == \"__main__\"",
   "d": "Test vrai seulement quand le fichier est lancé directement, pas quand il est importé.",
   "ex": "if __name__ == \"__main__\": main()",
   "ch": "modules"
  },
  {
   "k": "none",
   "t": "None",
   "d": "Valeur spéciale qui signifie « rien ». Renvoyée par une fonction sans return.",
   "ex": "resultat = None",
   "ch": "types"
  },
  {
   "k": "objet",
   "t": "Objet (instance)",
   "d": "Élément créé à partir d'une classe, avec ses propres valeurs d'attributs.",
   "ex": "e = Etudiant(\"Awa\")",
   "ch": "classes"
  },
  {
   "k": "operateur",
   "t": "Opérateur",
   "d": "Symbole qui effectue une opération : `+ - * / // % **`, `== <`, `and or not`…",
   "ex": "a + b",
   "ch": "operateurs"
  },
  {
   "k": "parametre",
   "t": "Paramètre",
   "d": "Nom placé entre les parenthèses d'un `def`, qui reçoit un argument.",
   "ex": "def aire(l, L):  # l et L",
   "ch": "fonctions"
  },
  {
   "k": "pep8",
   "t": "PEP 8",
   "d": "Guide de style officiel de Python : indentation, noms, longueur des lignes…",
   "ex": "ma_variable, MaClasse, MA_CONSTANTE",
   "ch": "pro"
  },
  {
   "k": "pip",
   "t": "pip",
   "d": "Outil en ligne de commande pour installer des paquets Python externes.",
   "ex": "pip install requests",
   "ch": "modules"
  },
  {
   "k": "polymorphisme",
   "t": "Polymorphisme",
   "d": "Des objets de classes différentes répondent à la même méthode, chacun à sa façon.",
   "ex": "for f in formes: f.aire()",
   "ch": "heritage"
  },
  {
   "k": "portee",
   "t": "Portée",
   "d": "Zone du programme où une variable existe : locale (dans une fonction) ou globale.",
   "ex": "def f():\n    x = 1  # locale",
   "ch": "portee-args"
  },
  {
   "k": "print",
   "t": "print",
   "d": "Affiche des valeurs dans la console.",
   "ex": "print(\"Bonjour\", 2026)",
   "ch": "premiers-pas"
  },
  {
   "k": "property",
   "t": "@property",
   "d": "Transforme une méthode en attribut calculé, avec contrôle possible à l'écriture.",
   "ex": "@property\ndef prix(self): ...",
   "ch": "magiques"
  },
  {
   "k": "raise",
   "t": "raise",
   "d": "Déclenche volontairement une exception.",
   "ex": "raise ValueError(\"âge invalide\")",
   "ch": "exceptions"
  },
  {
   "k": "range",
   "t": "range",
   "d": "Suite de nombres entiers : range(fin), range(début, fin), range(début, fin, pas). La fin est exclue.",
   "ex": "range(0, 10, 2)",
   "ch": "for"
  },
  {
   "k": "recursion",
   "t": "Récursion",
   "d": "Une fonction qui s'appelle elle-même pour résoudre un problème plus petit.",
   "ex": "def f(n): return 1 if n <= 1 else n * f(n - 1)",
   "ch": "recursion"
  },
  {
   "k": "reference",
   "t": "Référence",
   "d": "Deux noms peuvent désigner le même objet : modifier l'un modifie « l'autre ».",
   "ex": "b = a  # même liste",
   "ch": "listes"
  },
  {
   "k": "return",
   "t": "return",
   "d": "Renvoie une valeur à l'appelant et termine la fonction.",
   "ex": "return x * 2",
   "ch": "fonctions"
  },
  {
   "k": "self",
   "t": "self",
   "d": "Premier paramètre d'une méthode : l'objet sur lequel elle est appelée.",
   "ex": "def deposer(self, m): self.solde += m",
   "ch": "classes"
  },
  {
   "k": "slicing",
   "t": "Slicing (découpage)",
   "d": "Extraire une partie d'une séquence avec `[début:fin:pas]` ; la fin est exclue.",
   "ex": "\"Python\"[1:4]  # \"yth\"",
   "ch": "chaines"
  },
  {
   "k": "staticmethod",
   "t": "@staticmethod",
   "d": "Méthode rangée dans une classe qui ne reçoit ni l'objet ni la classe.",
   "ex": "@staticmethod\ndef bissextile(a): ...",
   "ch": "magiques"
  },
  {
   "k": "str",
   "t": "str",
   "d": "Type des chaînes de caractères (du texte).",
   "ex": "\"Bonjour\"",
   "ch": "types"
  },
  {
   "k": "super",
   "t": "super()",
   "d": "Donne accès aux méthodes de la classe mère.",
   "ex": "super().__init__(nom)",
   "ch": "heritage"
  },
  {
   "k": "test-unitaire",
   "t": "Test unitaire",
   "d": "Petit test automatique qui vérifie une seule fonction.",
   "ex": "def test_carre():\n    assert carre(3) == 9",
   "ch": "pro"
  },
  {
   "k": "traceback",
   "t": "Traceback",
   "d": "Message d'erreur de Python qui montre où l'erreur s'est produite (fichier, ligne).",
   "ex": "NameError: name \"x\" is not defined",
   "ch": "exceptions"
  },
  {
   "k": "try-except",
   "t": "try / except",
   "d": "Essayer un code et gérer l'erreur s'il en lève une, au lieu de planter.",
   "ex": "try:\n    int(s)\nexcept ValueError:\n    pass",
   "ch": "exceptions"
  },
  {
   "k": "tuple",
   "t": "Tuple",
   "d": "Séquence ordonnée et immuable, entre parenthèses.",
   "ex": "(3, 4)",
   "ch": "tuples-sets"
  },
  {
   "k": "type",
   "t": "Type",
   "d": "Nature d'une valeur : int, float, str, bool, list… Donné par `type()`.",
   "ex": "type(3.0)",
   "ch": "types"
  },
  {
   "k": "variable",
   "t": "Variable",
   "d": "Nom qui désigne une valeur stockée en mémoire.",
   "ex": "note = 15",
   "ch": "premiers-pas"
  },
  {
   "k": "variable-locale",
   "t": "Variable locale",
   "d": "Variable créée dans une fonction ; elle n'existe pas en dehors.",
   "ex": "def f():\n    x = 1",
   "ch": "portee-args"
  },
  {
   "k": "with",
   "t": "with",
   "d": "Utilise un gestionnaire de contexte : la ressource est libérée automatiquement.",
   "ex": "with open(\"f.txt\") as f: ...",
   "ch": "fichiers"
  },
  {
   "k": "yield",
   "t": "yield",
   "d": "Produit une valeur et met le générateur en pause jusqu'à la demande suivante.",
   "ex": "yield n",
   "ch": "generateurs"
  },
  {
   "k": "zip",
   "t": "zip",
   "d": "Parcourt plusieurs séquences en parallèle ; s'arrête à la plus courte.",
   "ex": "dict(zip(noms, notes))",
   "ch": "comprehensions"
  }
 ]
};
