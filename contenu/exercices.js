// Python Quest — généré depuis outils/exercices_src.py (ne pas modifier à la main)
window.EX=[
 {
  "id": "premiers-pas",
  "titre": "Se présenter",
  "enonce": "Crée une variable `nom` qui vaut \"Awa\" et une variable `age` qui vaut 19. Affiche ensuite exactement : Awa a 19 ans",
  "depart": "nom = \nage = \n",
  "tests": "assert nom == 'Awa', 'nom doit valoir \"Awa\"'\nassert age == 19, 'age doit valoir 19 (un nombre, pas une chaîne)'",
  "sortie": "Awa a 19 ans",
  "indice": "print() met un espace entre chaque valeur : print(nom, \"a\", age, \"ans\")",
  "solution": "nom = \"Awa\"\nage = 19\nprint(nom, \"a\", age, \"ans\")"
 },
 {
  "id": "types",
  "titre": "Additionner deux saisies",
  "enonce": "Écris la fonction `somme_textes(a, b)` qui reçoit deux chaînes contenant des nombres entiers (comme le renverrait input()) et renvoie leur somme sous forme d'entier.",
  "depart": "def somme_textes(a, b):\n    # à compléter\n    pass\n",
  "tests": "assert somme_textes('12', '3') == 15, 'somme_textes(\"12\", \"3\") doit renvoyer 15, pas \"123\"'\nassert somme_textes('0', '0') == 0\nassert type(somme_textes('2', '2')) is int, 'le résultat doit être un int'",
  "indice": "Convertis chaque chaîne avec int() avant d'additionner.",
  "solution": "def somme_textes(a, b):\n    return int(a) + int(b)"
 },
 {
  "id": "operateurs",
  "titre": "Convertir des secondes",
  "enonce": "Écris `decomposer(secondes)` qui renvoie un tuple (heures, minutes, secondes). Exemple : decomposer(3725) renvoie (1, 2, 5).",
  "depart": "def decomposer(secondes):\n    # utilise // et %\n    pass\n",
  "tests": "assert decomposer(3725) == (1, 2, 5), 'decomposer(3725) doit renvoyer (1, 2, 5)'\nassert decomposer(59) == (0, 0, 59)\nassert decomposer(7200) == (2, 0, 0)",
  "indice": "heures = secondes // 3600, puis le reste = secondes % 3600 donne les minutes et secondes.",
  "solution": "def decomposer(secondes):\n    h = secondes // 3600\n    reste = secondes % 3600\n    return h, reste // 60, reste % 60"
 },
 {
  "id": "chaines",
  "titre": "Les initiales",
  "enonce": "Écris `initiales(nom_complet)` qui renvoie les initiales en majuscules, chacune suivie d'un point. Exemple : initiales(\"awa camara\") renvoie \"A.C.\"",
  "depart": "def initiales(nom_complet):\n    pass\n",
  "tests": "assert initiales('awa camara') == 'A.C.', 'initiales(\"awa camara\") doit renvoyer \"A.C.\"'\nassert initiales('ibrahima sory bah') == 'I.S.B.'\nassert initiales('ali') == 'A.'",
  "indice": "split() découpe en mots ; mot[0].upper() donne la première lettre en majuscule.",
  "solution": "def initiales(nom_complet):\n    return \"\".join(m[0].upper() + \".\" for m in nom_complet.split())"
 },
 {
  "id": "conditions",
  "titre": "La mention",
  "enonce": "Écris `mention(note)` qui renvoie : \"Très bien\" (16 et plus), \"Bien\" (14 et plus), \"Assez bien\" (12 et plus), \"Passable\" (10 et plus), sinon \"Ajourné\".",
  "depart": "def mention(note):\n    pass\n",
  "tests": "assert mention(17) == 'Très bien'\nassert mention(16) == 'Très bien', '16 doit donner \"Très bien\"'\nassert mention(14.5) == 'Bien'\nassert mention(12) == 'Assez bien'\nassert mention(10) == 'Passable', '10 doit donner \"Passable\"'\nassert mention(9.99) == 'Ajourné'",
  "indice": "Teste de la plus grande note à la plus petite avec if / elif / else.",
  "solution": "def mention(note):\n    if note >= 16:\n        return \"Très bien\"\n    elif note >= 14:\n        return \"Bien\"\n    elif note >= 12:\n        return \"Assez bien\"\n    elif note >= 10:\n        return \"Passable\"\n    else:\n        return \"Ajourné\""
 },
 {
  "id": "for",
  "titre": "Somme des pairs",
  "enonce": "Écris `somme_pairs(n)` qui renvoie la somme des nombres pairs de 0 à n inclus, avec une boucle for. Exemple : somme_pairs(10) renvoie 30.",
  "depart": "def somme_pairs(n):\n    total = 0\n    # boucle ici\n    return total\n",
  "tests": "assert somme_pairs(10) == 30, 'somme_pairs(10) doit renvoyer 30 (n est inclus)'\nassert somme_pairs(5) == 6\nassert somme_pairs(0) == 0",
  "indice": "range(0, n + 1, 2) donne 0, 2, 4… jusqu'à n inclus.",
  "solution": "def somme_pairs(n):\n    total = 0\n    for i in range(0, n + 1, 2):\n        total += i\n    return total"
 },
 {
  "id": "while",
  "titre": "Compter les chiffres",
  "enonce": "Écris `nb_chiffres(n)` qui renvoie le nombre de chiffres d'un entier positif n, avec une boucle while (sans utiliser str ni len). nb_chiffres(0) renvoie 1.",
  "depart": "def nb_chiffres(n):\n    pass\n",
  "tests": "assert nb_chiffres(12345) == 5\nassert nb_chiffres(7) == 1\nassert nb_chiffres(0) == 1, 'nb_chiffres(0) doit renvoyer 1'\nassert nb_chiffres(1000) == 4",
  "indice": "Divise n par 10 (n //= 10) tant qu'il reste des chiffres, et compte les tours.",
  "solution": "def nb_chiffres(n):\n    c = 1\n    while n >= 10:\n        n //= 10\n        c += 1\n    return c"
 },
 {
  "id": "listes",
  "titre": "Filtrer sans abîmer",
  "enonce": "Écris `sans_negatifs(L)` qui renvoie une NOUVELLE liste contenant les éléments positifs ou nuls de L, sans modifier L.",
  "depart": "def sans_negatifs(L):\n    pass\n",
  "tests": "L = [3, -1, 2, -5, 0]\nr = sans_negatifs(L)\nassert r == [3, 2, 0], 'résultat attendu : [3, 2, 0]'\nassert L == [3, -1, 2, -5, 0], 'la liste de départ ne doit pas être modifiée'\nassert sans_negatifs([]) == []",
  "indice": "Crée une liste vide, puis append() chaque élément >= 0.",
  "solution": "def sans_negatifs(L):\n    r = []\n    for x in L:\n        if x >= 0:\n            r.append(x)\n    return r"
 },
 {
  "id": "tuples-sets",
  "titre": "Éléments communs",
  "enonce": "Écris `communs(a, b)` qui renvoie la liste TRIÉE des éléments présents dans les deux listes, sans doublons.",
  "depart": "def communs(a, b):\n    pass\n",
  "tests": "assert communs([1, 2, 2, 3], [2, 3, 4]) == [2, 3], 'attendu : [2, 3]'\nassert communs([5, 1], [1, 5, 5]) == [1, 5], 'le résultat doit être trié'\nassert communs([1], [2]) == []",
  "indice": "set(a) & set(b) donne l'intersection ; sorted() la transforme en liste triée.",
  "solution": "def communs(a, b):\n    return sorted(set(a) & set(b))"
 },
 {
  "id": "dicts",
  "titre": "Fréquence des lettres",
  "enonce": "Écris `frequences(mot)` qui renvoie un dictionnaire {lettre: nombre d'apparitions}.",
  "depart": "def frequences(mot):\n    d = {}\n    # à compléter\n    return d\n",
  "tests": "assert frequences('aab') == {'a': 2, 'b': 1}\nassert frequences('') == {}\nassert frequences('conakry')['k'] == 1",
  "indice": "d[lettre] = d.get(lettre, 0) + 1",
  "solution": "def frequences(mot):\n    d = {}\n    for c in mot:\n        d[c] = d.get(c, 0) + 1\n    return d"
 },
 {
  "id": "fonctions",
  "titre": "Statistiques",
  "enonce": "Écris `stats(notes)` qui renvoie un tuple (minimum, maximum, moyenne arrondie à 2 décimales).",
  "depart": "def stats(notes):\n    pass\n",
  "tests": "assert stats([12, 15, 9]) == (9, 15, 12.0)\nassert stats([10, 11, 11]) == (10, 11, 10.67), 'la moyenne doit être arrondie avec round(…, 2)'",
  "indice": "return min(notes), max(notes), round(sum(notes) / len(notes), 2)",
  "solution": "def stats(notes):\n    return min(notes), max(notes), round(sum(notes) / len(notes), 2)"
 },
 {
  "id": "portee-args",
  "titre": "Moyenne souple",
  "enonce": "Écris `moyenne(*notes)` qui accepte n'importe quel nombre de notes et renvoie leur moyenne, ou 0 s'il n'y en a aucune.",
  "depart": "def moyenne(*notes):\n    pass\n",
  "tests": "assert moyenne(10, 20) == 15\nassert moyenne(12) == 12\nassert moyenne() == 0, 'sans note, il faut renvoyer 0 (pas de division par zéro)'",
  "indice": "notes est un tuple : teste if not notes avant de diviser.",
  "solution": "def moyenne(*notes):\n    if not notes:\n        return 0\n    return sum(notes) / len(notes)"
 },
 {
  "id": "exceptions",
  "titre": "Lecture sûre",
  "enonce": "Écris `lire_entier(s)` qui renvoie l'entier contenu dans la chaîne s, ou None si s n'est pas un entier valide. Utilise try / except.",
  "depart": "def lire_entier(s):\n    pass\n",
  "tests": "assert lire_entier('42') == 42\nassert lire_entier('abc') is None, 'lire_entier(\"abc\") doit renvoyer None'\nassert lire_entier('3.5') is None\nassert lire_entier('-7') == -7",
  "indice": "try: return int(s)  except ValueError: return None",
  "solution": "def lire_entier(s):\n    try:\n        return int(s)\n    except ValueError:\n        return None"
 },
 {
  "id": "fichiers",
  "titre": "Écrire puis relire",
  "enonce": "Écris `sauver_et_relire(lignes)` qui écrit chaque chaîne de la liste sur sa propre ligne dans le fichier \"test.txt\", puis relit le fichier et renvoie le nombre de lignes lues.",
  "depart": "def sauver_et_relire(lignes):\n    pass\n",
  "tests": "assert sauver_et_relire(['a', 'b', 'c']) == 3\nassert open('test.txt', encoding='utf-8').read() == 'a\\nb\\nc\\n', 'chaque ligne doit finir par \\\\n'\nassert sauver_et_relire([]) == 0",
  "indice": "Écris avec with open(…, \"w\") et f.write(ligne + \"\\n\"), puis relis avec len(f.readlines()).",
  "solution": "def sauver_et_relire(lignes):\n    with open(\"test.txt\", \"w\", encoding=\"utf-8\") as f:\n        for l in lignes:\n            f.write(l + \"\\n\")\n    with open(\"test.txt\", encoding=\"utf-8\") as f:\n        return len(f.readlines())"
 },
 {
  "id": "modules",
  "titre": "Aire d'un cercle",
  "enonce": "Importe le module math et écris `aire_cercle(r)` qui renvoie l'aire π × r² arrondie à 2 décimales.",
  "depart": "def aire_cercle(r):\n    pass\n",
  "tests": "assert aire_cercle(1) == 3.14\nassert aire_cercle(2) == 12.57, 'utilise math.pi, pas 3.14'\nassert aire_cercle(0) == 0",
  "indice": "import math en haut du fichier, puis round(math.pi * r ** 2, 2).",
  "solution": "import math\n\ndef aire_cercle(r):\n    return round(math.pi * r ** 2, 2)"
 },
 {
  "id": "comprehensions",
  "titre": "Carrés impairs",
  "enonce": "Écris `carres_impairs(n)` qui renvoie, en UNE compréhension de liste, les carrés des nombres impairs strictement inférieurs à n.",
  "depart": "def carres_impairs(n):\n    return []\n",
  "tests": "assert carres_impairs(8) == [1, 9, 25, 49]\nassert carres_impairs(1) == []\nassert carres_impairs(4) == [1, 9]",
  "indice": "[x ** 2 for x in range(n) if x % 2 == 1]",
  "solution": "def carres_impairs(n):\n    return [x ** 2 for x in range(n) if x % 2 == 1]"
 },
 {
  "id": "classes",
  "titre": "La classe Rectangle",
  "enonce": "Crée la classe `Rectangle` avec un constructeur (largeur, hauteur) et deux méthodes : `aire()` et `perimetre()`.",
  "depart": "class Rectangle:\n    pass\n",
  "tests": "r = Rectangle(3, 4)\nassert r.largeur == 3 and r.hauteur == 4, 'stocke largeur et hauteur dans self'\nassert r.aire() == 12\nassert r.perimetre() == 14",
  "indice": "def __init__(self, largeur, hauteur): self.largeur = largeur …",
  "solution": "class Rectangle:\n    def __init__(self, largeur, hauteur):\n        self.largeur = largeur\n        self.hauteur = hauteur\n    def aire(self):\n        return self.largeur * self.hauteur\n    def perimetre(self):\n        return 2 * (self.largeur + self.hauteur)"
 },
 {
  "id": "heritage",
  "titre": "Le chien qui parle",
  "enonce": "La classe Animal est donnée. Crée `Chien`, qui hérite d'Animal, et redéfinis `parler()` pour renvoyer \"<nom> dit Wouf\".",
  "depart": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def parler(self):\n        return \"...\"\n\nclass Chien(Animal):\n    pass\n",
  "tests": "c = Chien('Rex')\nassert isinstance(c, Animal), 'Chien doit hériter d\\'Animal'\nassert c.parler() == 'Rex dit Wouf'\nassert Animal('X').parler() == '...'",
  "indice": "Dans Chien : def parler(self): return self.nom + \" dit Wouf\"",
  "solution": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def parler(self):\n        return \"...\"\n\nclass Chien(Animal):\n    def parler(self):\n        return f\"{self.nom} dit Wouf\""
 },
 {
  "id": "magiques",
  "titre": "Additionner de l'argent",
  "enonce": "Crée la classe `Argent(montant)` pour que l'on puisse additionner deux objets avec + et que print affiche \"<montant> GNF\".",
  "depart": "class Argent:\n    def __init__(self, montant):\n        self.montant = montant\n",
  "tests": "a = Argent(500) + Argent(250)\nassert isinstance(a, Argent), '+ doit renvoyer un objet Argent'\nassert a.montant == 750\nassert str(a) == '750 GNF', 'str() doit donner \"750 GNF\"'",
  "indice": "Ajoute __add__(self, autre) qui renvoie Argent(self.montant + autre.montant), et __str__.",
  "solution": "class Argent:\n    def __init__(self, montant):\n        self.montant = montant\n    def __add__(self, autre):\n        return Argent(self.montant + autre.montant)\n    def __str__(self):\n        return f\"{self.montant} GNF\""
 },
 {
  "id": "fonctionnel",
  "titre": "Classement",
  "enonce": "Écris `classement(etudiants)` qui reçoit une liste de tuples (nom, note) et renvoie la liste des NOMS, de la meilleure note à la moins bonne. Utilise sorted avec une lambda.",
  "depart": "def classement(etudiants):\n    pass\n",
  "tests": "e = [('Ali', 12), ('Awa', 17), ('Sekou', 14)]\nassert classement(e) == ['Awa', 'Sekou', 'Ali']\nassert classement([]) == []",
  "indice": "sorted(etudiants, key=lambda e: e[1], reverse=True), puis garde e[0].",
  "solution": "def classement(etudiants):\n    return [n for n, _ in sorted(etudiants, key=lambda e: e[1], reverse=True)]"
 },
 {
  "id": "generateurs",
  "titre": "Générateur de Fibonacci",
  "enonce": "Écris le générateur `fibo(n)` qui produit les n premiers nombres de Fibonacci (0, 1, 1, 2, 3, 5…) avec yield.",
  "depart": "def fibo(n):\n    pass\n",
  "tests": "import types\nassert isinstance(fibo(3), types.GeneratorType), 'fibo doit utiliser yield'\nassert list(fibo(6)) == [0, 1, 1, 2, 3, 5]\nassert list(fibo(0)) == []",
  "indice": "a, b = 0, 1 puis, n fois : yield a ; a, b = b, a + b",
  "solution": "def fibo(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b"
 },
 {
  "id": "decorateurs",
  "titre": "Compter les appels",
  "enonce": "Écris le décorateur `compter_appels` : la fonction décorée doit garder son comportement et avoir un attribut `appels` qui compte combien de fois elle a été appelée.",
  "depart": "def compter_appels(f):\n    def wrapper(*args, **kwargs):\n        return f(*args, **kwargs)\n    return wrapper\n",
  "tests": "@compter_appels\ndef double(x):\n    return 2 * x\nassert double(4) == 8, 'la fonction doit toujours renvoyer son résultat'\ndouble(1)\nassert double.appels == 2, 'après 2 appels, double.appels doit valoir 2'",
  "indice": "Initialise wrapper.appels = 0 avant le return, et fais wrapper.appels += 1 dans wrapper.",
  "solution": "def compter_appels(f):\n    def wrapper(*args, **kwargs):\n        wrapper.appels += 1\n        return f(*args, **kwargs)\n    wrapper.appels = 0\n    return wrapper"
 },
 {
  "id": "contextes",
  "titre": "Un journal sûr",
  "enonce": "Crée la classe `Journal(liste)`, un gestionnaire de contexte qui ajoute \"début\" à la liste en entrant et \"fin\" en sortant, même si une erreur survient (l'erreur doit quand même remonter).",
  "depart": "class Journal:\n    def __init__(self, liste):\n        self.liste = liste\n",
  "tests": "log = []\nwith Journal(log):\n    log.append('travail')\nassert log == ['début', 'travail', 'fin']\nlog2 = []\ntry:\n    with Journal(log2):\n        raise ValueError\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('l\\'erreur ne doit pas être étouffée')\nassert log2 == ['début', 'fin'], '\"fin\" doit être ajouté même en cas d\\'erreur'",
  "indice": "__enter__ ajoute \"début\" ; __exit__(self, t, v, tb) ajoute \"fin\" et renvoie False.",
  "solution": "class Journal:\n    def __init__(self, liste):\n        self.liste = liste\n    def __enter__(self):\n        self.liste.append(\"début\")\n        return self\n    def __exit__(self, t, v, tb):\n        self.liste.append(\"fin\")\n        return False"
 },
 {
  "id": "typage",
  "titre": "Dataclass Etudiant",
  "enonce": "Crée la dataclass `Etudiant` avec un champ `nom: str` et un champ `notes: list[float]` vide par défaut, et une méthode `moyenne()` (0 si pas de notes).",
  "depart": "from dataclasses import dataclass, field\n\n",
  "tests": "from dataclasses import is_dataclass\nassert is_dataclass(Etudiant), 'utilise @dataclass'\na, b = Etudiant('Awa'), Etudiant('Ali')\na.notes.append(12)\nassert b.notes == [], 'chaque étudiant doit avoir sa propre liste (default_factory)'\na.notes.append(16)\nassert a.moyenne() == 14\nassert b.moyenne() == 0",
  "indice": "notes: list[float] = field(default_factory=list)",
  "solution": "from dataclasses import dataclass, field\n\n@dataclass\nclass Etudiant:\n    nom: str\n    notes: list[float] = field(default_factory=list)\n    def moyenne(self):\n        return sum(self.notes) / len(self.notes) if self.notes else 0"
 },
 {
  "id": "collections",
  "titre": "Mots les plus fréquents",
  "enonce": "Écris `top_mots(texte, n)` qui renvoie les n mots les plus fréquents sous forme de liste de tuples (mot, nombre). Utilise Counter.",
  "depart": "from collections import Counter\n\ndef top_mots(texte, n):\n    pass\n",
  "tests": "assert top_mots('le chat et le chien et le rat', 2) == [('le', 3), ('et', 2)]\nassert top_mots('a', 1) == [('a', 1)]",
  "indice": "Counter(texte.split()).most_common(n)",
  "solution": "from collections import Counter\n\ndef top_mots(texte, n):\n    return Counter(texte.split()).most_common(n)"
 },
 {
  "id": "recursion",
  "titre": "Somme des chiffres récursive",
  "enonce": "Écris `somme_chiffres(n)` de façon RÉCURSIVE (sans boucle) : somme_chiffres(1234) renvoie 10.",
  "depart": "def somme_chiffres(n):\n    pass\n",
  "tests": "assert somme_chiffres(1234) == 10\nassert somme_chiffres(0) == 0\nassert somme_chiffres(9) == 9",
  "indice": "Cas de base : n < 10. Sinon : n % 10 + somme_chiffres(n // 10).",
  "solution": "def somme_chiffres(n):\n    if n < 10:\n        return n\n    return n % 10 + somme_chiffres(n // 10)"
 },
 {
  "id": "asyncio",
  "titre": "Doubler en parallèle",
  "enonce": "Écris la coroutine `doubler_tous(nombres)` qui lance `doubler(x)` pour chaque nombre EN PARALLÈLE avec asyncio.gather et renvoie la liste des résultats.",
  "depart": "import asyncio\n\nasync def doubler(x):\n    await asyncio.sleep(0.01)\n    return x * 2\n\nasync def doubler_tous(nombres):\n    pass\n",
  "tests": "r = await doubler_tous([1, 2, 3])\nassert r == [2, 4, 6], 'attendu : [2, 4, 6]'",
  "indice": "return await asyncio.gather(*(doubler(x) for x in nombres)) — puis list() du résultat.",
  "solution": "import asyncio\n\nasync def doubler(x):\n    await asyncio.sleep(0.01)\n    return x * 2\n\nasync def doubler_tous(nombres):\n    return list(await asyncio.gather(*(doubler(x) for x in nombres)))"
 },
 {
  "id": "pro",
  "titre": "Palindrome testé",
  "enonce": "Écris `est_palindrome(s)` qui ignore les espaces et les majuscules (\"Engage le jeu que je le gagne\" est un palindrome). Ajoute ensuite tes propres assert sous la fonction.",
  "depart": "def est_palindrome(s):\n    pass\n\n# tes tests :\n",
  "tests": "assert est_palindrome('radar')\nassert est_palindrome('Engage le jeu que je le gagne'), 'ignore les espaces et les majuscules'\nassert not est_palindrome('python')\nassert est_palindrome('')",
  "indice": "t = s.replace(\" \", \"\").lower(), puis compare t à t[::-1].",
  "solution": "def est_palindrome(s):\n    t = s.replace(\" \", \"\").lower()\n    return t == t[::-1]\n\nassert est_palindrome(\"kayak\")\nassert not est_palindrome(\"abc\")"
 },
 {
  "id": "projet-debutant",
  "niveau": "Débutant",
  "titre": "Mini-projet : le bulletin de classe",
  "enonce": "Écris `bulletin(notes)` qui reçoit la liste des notes d'une classe et renvoie un dictionnaire avec les clés \"moyenne\" (arrondie à 2), \"max\", \"min\" et \"admis\" (nombre de notes >= 10). Pour une liste vide, renvoie None.",
  "depart": "def bulletin(notes):\n    pass\n",
  "tests": "b = bulletin([12, 8, 15, 10])\nassert b == {'moyenne': 11.25, 'max': 15, 'min': 8, 'admis': 3}, f'obtenu : {b}'\nassert bulletin([]) is None, 'liste vide : renvoie None'",
  "indice": "Commence par if not notes: return None, puis construis le dict avec sum, len, max, min et une boucle de comptage.",
  "solution": "def bulletin(notes):\n    if not notes:\n        return None\n    admis = 0\n    for n in notes:\n        if n >= 10:\n            admis += 1\n    return {\"moyenne\": round(sum(notes) / len(notes), 2), \"max\": max(notes), \"min\": min(notes), \"admis\": admis}"
 },
 {
  "id": "projet-intermediaire",
  "niveau": "Intermédiaire",
  "titre": "Mini-projet : la gestion de stock",
  "enonce": "Le stock est un dict {produit: quantité}. Écris :\n• `ajouter(stock, produit, qte)` : ajoute la quantité (crée le produit s'il n'existe pas) ;\n• `retirer(stock, produit, qte)` : lève ValueError si le produit manque ou si la quantité est insuffisante ;\n• `valeur(stock, prix)` : renvoie la valeur totale, prix étant un dict {produit: prix unitaire}.",
  "depart": "def ajouter(stock, produit, qte):\n    pass\n\ndef retirer(stock, produit, qte):\n    pass\n\ndef valeur(stock, prix):\n    pass\n",
  "tests": "s = {}\najouter(s, 'riz', 10)\najouter(s, 'riz', 5)\najouter(s, 'huile', 2)\nassert s == {'riz': 15, 'huile': 2}\nretirer(s, 'riz', 4)\nassert s['riz'] == 11\nfor p, q in [('riz', 100), ('sucre', 1)]:\n    try:\n        retirer(s, p, q)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(f'retirer({p!r}, {q}) doit lever ValueError')\nassert s['riz'] == 11, 'un retrait refusé ne doit pas modifier le stock'\nassert valeur(s, {'riz': 500, 'huile': 1200}) == 11 * 500 + 2 * 1200",
  "indice": "stock.get(produit, 0) aide pour ajouter et vérifier ; raise ValueError(\"stock insuffisant\") avant de modifier.",
  "solution": "def ajouter(stock, produit, qte):\n    stock[produit] = stock.get(produit, 0) + qte\n\ndef retirer(stock, produit, qte):\n    if stock.get(produit, 0) < qte:\n        raise ValueError(\"stock insuffisant\")\n    stock[produit] -= qte\n\ndef valeur(stock, prix):\n    return sum(q * prix[p] for p, q in stock.items())"
 },
 {
  "id": "projet-avance",
  "niveau": "Avancé",
  "titre": "Mini-projet : la banque en POO",
  "enonce": "Crée :\n• `Compte(titulaire, solde=0)` avec `deposer(m)`, `retirer(m)` (ValueError si solde insuffisant ou montant <= 0) et `__str__` qui renvoie \"<titulaire> : <solde> GNF\" ;\n• `CompteEpargne(Compte)` avec un `taux` en plus et `appliquer_interets()` qui ajoute solde × taux (arrondi à l'entier).",
  "depart": "class Compte:\n    pass\n\nclass CompteEpargne(Compte):\n    pass\n",
  "tests": "c = Compte('Awa')\nc.deposer(1000)\nc.retirer(300)\nassert c.solde == 700\nassert str(c) == 'Awa : 700 GNF', f'obtenu : {str(c)}'\nfor m in (5000, -10, 0):\n    try:\n        c.retirer(m)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(f'retirer({m}) doit lever ValueError')\ne = CompteEpargne('Ali', 10000, 0.05)\nassert isinstance(e, Compte), 'CompteEpargne doit hériter de Compte'\ne.appliquer_interets()\nassert e.solde == 10500",
  "indice": "Dans CompteEpargne.__init__, appelle super().__init__(titulaire, solde) puis stocke self.taux.",
  "solution": "class Compte:\n    def __init__(self, titulaire, solde=0):\n        self.titulaire = titulaire\n        self.solde = solde\n    def deposer(self, m):\n        if m <= 0:\n            raise ValueError(\"montant invalide\")\n        self.solde += m\n    def retirer(self, m):\n        if m <= 0 or m > self.solde:\n            raise ValueError(\"retrait impossible\")\n        self.solde -= m\n    def __str__(self):\n        return f\"{self.titulaire} : {self.solde} GNF\"\n\nclass CompteEpargne(Compte):\n    def __init__(self, titulaire, solde=0, taux=0.0):\n        super().__init__(titulaire, solde)\n        self.taux = taux\n    def appliquer_interets(self):\n        self.solde += round(self.solde * self.taux)"
 },
 {
  "id": "projet-expert",
  "niveau": "Expert",
  "titre": "Mini-projet : l'analyseur de résultats",
  "enonce": "Crée :\n• la dataclass `Note(etudiant: str, matiere: str, valeur: float)` ;\n• `moyennes(notes)` qui renvoie un dict {étudiant: moyenne arrondie à 2}, trié par nom (utilise defaultdict) ;\n• le générateur `admis(notes)` qui produit, par ordre alphabétique, les étudiants dont la moyenne est >= 10.",
  "depart": "from dataclasses import dataclass\nfrom collections import defaultdict\n\n",
  "tests": "from dataclasses import is_dataclass\nimport types\nassert is_dataclass(Note)\nN = [Note('Awa', 'Algo', 16), Note('Ali', 'Algo', 8), Note('Awa', 'Unix', 12), Note('Ali', 'Unix', 9), Note('Sekou', 'Algo', 10)]\nm = moyennes(N)\nassert m == {'Ali': 8.5, 'Awa': 14.0, 'Sekou': 10.0}, f'obtenu : {m}'\nassert list(m) == ['Ali', 'Awa', 'Sekou'], 'le dict doit être trié par nom'\nassert isinstance(admis(N), types.GeneratorType), 'admis doit utiliser yield'\nassert list(admis(N)) == ['Awa', 'Sekou']",
  "indice": "Groupe les valeurs : d = defaultdict(list); d[n.etudiant].append(n.valeur). Puis {k: round(sum(v)/len(v), 2) for k, v in sorted(d.items())}.",
  "solution": "from dataclasses import dataclass\nfrom collections import defaultdict\n\n@dataclass\nclass Note:\n    etudiant: str\n    matiere: str\n    valeur: float\n\ndef moyennes(notes):\n    d = defaultdict(list)\n    for n in notes:\n        d[n.etudiant].append(n.valeur)\n    return {k: round(sum(v) / len(v), 2) for k, v in sorted(d.items())}\n\ndef admis(notes):\n    for nom, moy in moyennes(notes).items():\n        if moy >= 10:\n            yield nom"
 }
];
