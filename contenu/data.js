// Python Quest — contenu des cours
// Leçon : [titre, explication, code, sortie]
// Quiz : [type, question, code, options (1re = bonne), explication]  types : o = sortie, q = QCM, f = à compléter
window.CH=[
{
"id": "premiers-pas",
"n": "Débutant",
"t": "Premiers pas",
"d": "print, commentaires, variables, input",
"L": [
[
"Afficher avec print",
"`print()` affiche du texte ou des valeurs. Plusieurs valeurs séparées par des virgules sont affichées avec un espace entre elles.",
"print(\"Bonjour Conakry\")\nprint(\"Note :\", 15, \"/\", 20)",
"Bonjour Conakry\nNote : 15 / 20"
],
[
"Les commentaires",
"Tout ce qui suit `#` est ignoré par Python. On s'en sert pour expliquer son code aux autres (et à soi-même).",
"# Ceci est un commentaire\nprint(\"Visible\")  # commentaire en fin de ligne",
"Visible"
],
[
"Les variables",
"Une variable est un nom qui désigne une valeur. On l'affecte avec `=`. Le nom contient des lettres, des chiffres et `_`, mais ne commence jamais par un chiffre. `age` et `Age` sont deux variables différentes.",
"age = 19\nnom = \"Fatou\"\nage = age + 1\nprint(nom, \"a\", age, \"ans\")",
"Fatou a 20 ans"
],
[
"Affectation multiple",
"On peut affecter plusieurs variables d'un coup, et même échanger deux valeurs sans variable temporaire.",
"a, b = 3, 7\na, b = b, a\nprint(a, b)",
"7 3"
],
[
"Lire une saisie avec input",
"`input()` attend que l'utilisateur tape quelque chose et renvoie TOUJOURS une chaîne (str). Pour un nombre, on convertit avec `int()` ou `float()`.",
"nom = input(\"Ton nom ? \")\nage = int(input(\"Ton âge ? \"))\nprint(\"Dans 5 ans,\", nom, \"aura\", age + 5, \"ans\")",
"Ton nom ? Fatou\nTon âge ? 19\nDans 5 ans, Fatou aura 24 ans"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"x = 5\ny = x\nx = 10\nprint(y)",
[
"5",
"10",
"x",
"Erreur"
],
"y a reçu la valeur de x au moment de l'affectation (5). Changer x ensuite ne modifie pas y."
],
[
"q",
"Quel nom de variable est INVALIDE ?",
"",
[
"2eme_note",
"ma_note",
"_total",
"noteFinale"
],
"Un nom de variable ne peut pas commencer par un chiffre."
],
[
"f",
"Complète pour afficher Bonjour.",
"___(\"Bonjour\")",
[
"print"
],
"print() affiche une valeur dans la console."
],
[
"o",
"Que va afficher ce code ?",
"a, b = 3, 7\na, b = b, a\nprint(a, b)",
[
"7 3",
"3 7",
"7 7",
"Erreur"
],
"L'affectation multiple échange les deux valeurs."
],
[
"q",
"L'utilisateur tape 20 à input(). Quel est le type de la valeur reçue ?",
"",
[
"str",
"int",
"float",
"bool"
],
"input() renvoie toujours une chaîne. Il faut int(input()) pour obtenir un entier."
]
]
},
{
"id": "types",
"n": "Débutant",
"t": "Types & conversions",
"d": "int, float, str, bool, None",
"L": [
[
"Les types de base",
"`int` (entiers), `float` (décimaux), `str` (texte), `bool` (`True` / `False`) et `None` (absence de valeur). `type()` donne le type d'une valeur.",
"print(type(42))\nprint(type(3.14))\nprint(type(\"salut\"))\nprint(type(True))\nprint(type(None))",
"<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>\n<class 'NoneType'>"
],
[
"Convertir",
"`int()`, `float()`, `str()` et `bool()` convertissent une valeur. `int()` sur un float coupe la partie décimale (il n'arrondit pas). Une conversion impossible lève `ValueError`.",
"print(int(\"12\") + 1)\nprint(float(\"2.5\") * 2)\nprint(str(7) + \"7\")\nprint(int(3.9))",
"13\n5.0\n77\n3"
],
[
"Vrai ou faux ?",
"Sont considérés comme faux : `0`, `0.0`, `\"\"` (chaîne vide), `[]`, `{}` et `None`. Tout le reste est vrai, même la chaîne `\"0\"`.",
"print(bool(0), bool(\"\"), bool([]))\nprint(bool(5), bool(\"0\"), bool([0]))",
"False False False\nTrue True True"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"print(type(3.0))",
[
"<class 'float'>",
"<class 'int'>",
"3.0",
"<class 'double'>"
],
"Un nombre avec un point décimal est un float, même si sa partie décimale vaut 0."
],
[
"o",
"Que va afficher ce code ?",
"print(int(\"12\") + 3)",
[
"15",
"123",
"Erreur",
"12 3"
],
"int(\"12\") donne 12, puis 12 + 3 = 15."
],
[
"o",
"Que va afficher ce code ?",
"print(\"12\" + \"3\")",
[
"123",
"15",
"Erreur",
"12 3"
],
"Avec deux chaînes, + les concatène."
],
[
"q",
"Que se passe-t-il avec int(\"3.5\") ?",
"",
[
"Une erreur ValueError",
"3",
"4",
"3.5"
],
"int() ne lit pas une chaîne avec un point. Il faut int(float(\"3.5\"))."
],
[
"o",
"Que va afficher ce code ?",
"print(bool(0), bool(\"0\"))",
[
"False True",
"False False",
"True True",
"True False"
],
"0 est faux, mais \"0\" est une chaîne non vide, donc vraie."
]
]
},
{
"id": "operateurs",
"n": "Débutant",
"t": "Opérateurs",
"d": "Calculs, comparaisons, logique",
"L": [
[
"Arithmétique",
"`+ - * /` classiques, `//` division entière, `%` reste (modulo), `**` puissance. `/` renvoie toujours un float.",
"print(7 / 2, 7 // 2, 7 % 2, 2 ** 10)",
"3.5 3 1 1024"
],
[
"Affectation composée",
"`x += 3` équivaut à `x = x + 3`. Il existe aussi `-=`, `*=`, `/=`, `//=` et `%=`.",
"x = 10\nx += 5\nx //= 4\nprint(x)",
"3"
],
[
"Comparaisons et logique",
"`== != < > <= >=` renvoient un booléen. On combine avec `and`, `or` et `not`. Python accepte les comparaisons enchaînées comme `10 <= n < 20`.",
"n = 14\nprint(n > 10 and n % 2 == 0)\nprint(not n == 14)\nprint(10 <= n < 20)",
"True\nFalse\nTrue"
],
[
"Priorité des opérations",
"D'abord `**`, puis `* / // %`, puis `+ -`, puis les comparaisons, puis `not`, `and`, `or`. Les parenthèses lèvent le doute. Attention : `-2 ** 2` vaut -4.",
"print(2 + 3 * 4)\nprint((2 + 3) * 4)\nprint(-2 ** 2)",
"14\n20\n-4"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"print(7 // 2)",
[
"3",
"3.5",
"4",
"1"
],
"// est la division entière."
],
[
"o",
"Que va afficher ce code ?",
"print(7 % 3)",
[
"1",
"2",
"2.33",
"0"
],
"% donne le reste : 7 = 3 × 2 + 1."
],
[
"o",
"Que va afficher ce code ?",
"print(10 / 2)",
[
"5.0",
"5",
"2",
"Erreur"
],
"/ renvoie toujours un float."
],
[
"o",
"Que va afficher ce code ?",
"print(3 > 2 and 2 > 5)",
[
"False",
"True",
"None",
"Erreur"
],
"and n'est vrai que si les deux côtés sont vrais."
],
[
"o",
"Que va afficher ce code ?",
"x = 10\nx += 5\nx *= 2\nprint(x)",
[
"30",
"20",
"25",
"15"
],
"15 puis 30."
],
[
"o",
"Que va afficher ce code ?",
"print(2 + 3 * 2 ** 2)",
[
"14",
"100",
"22",
"20"
],
"** d'abord (4), puis * (12), puis + (14)."
]
]
},
{
"id": "chaines",
"n": "Débutant",
"t": "Chaînes de caractères",
"d": "Index, slicing, méthodes, f-strings",
"L": [
[
"Index et longueur",
"Chaque caractère a une position qui commence à 0. Les index négatifs partent de la fin. `len()` donne la longueur. Une chaîne est immuable : on ne peut pas modifier un caractère.",
"s = \"Python\"\nprint(s[0], s[2], s[-1], len(s))",
"P t n 6"
],
[
"Découpage (slicing)",
"`s[début:fin:pas]` : la fin est exclue. On peut omettre le début ou la fin. `s[::-1]` inverse la chaîne.",
"s = \"Python\"\nprint(s[1:4], s[:2], s[3:], s[::-1])",
"yth Py hon nohtyP"
],
[
"Méthodes utiles",
"`upper()`, `lower()`, `strip()` (retire les espaces aux bords), `replace()`, `split()` (découpe en liste), `join()` (assemble), `find()`, `count()`, `startswith()`.",
"t = \"  bonjour le monde  \"\nprint(t.strip().upper())\nprint(\"a-b-c\".split(\"-\"))\nprint(\" \".join([\"un\", \"deux\"]))\nprint(\"ananas\".count(\"a\"))",
"BONJOUR LE MONDE\n['a', 'b', 'c']\nun deux\n3"
],
[
"f-strings",
"Avec le préfixe `f`, les expressions entre accolades sont remplacées par leur valeur. `:.2f` affiche 2 décimales.",
"nom = \"Awa\"\nmoy = 13.456\nprint(f\"{nom} a {moy:.2f} de moyenne\")\nprint(f\"{2 + 3 = }\")",
"Awa a 13.46 de moyenne\n2 + 3 = 5"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"s = \"Python\"\nprint(s[0], s[-1])",
[
"P n",
"P o",
"y n",
"Erreur"
],
"0 = premier, -1 = dernier."
],
[
"o",
"Que va afficher ce code ?",
"print(\"Python\"[1:4])",
[
"yth",
"Pyt",
"ytho",
"pyth"
],
"Index 1, 2 et 3 ; la fin est exclue."
],
[
"o",
"Que va afficher ce code ?",
"print(\"ab\" * 3)",
[
"ababab",
"ab3",
"Erreur",
"ab ab ab"
],
"Multiplier une chaîne la répète."
],
[
"f",
"Complète pour obtenir CONAKRY.",
"ville = \"conakry\"\nprint(ville.___())",
[
"upper"
],
".upper() met en majuscules."
],
[
"o",
"Que va afficher ce code ?",
"print(\"a,b,c\".split(\",\"))",
[
"['a', 'b', 'c']",
"abc",
"a b c",
"('a', 'b', 'c')"
],
"split() découpe la chaîne et renvoie une liste."
],
[
"o",
"Que va afficher ce code ?",
"print(\"radar\"[::-1] == \"radar\")",
[
"True",
"False",
"radar",
"Erreur"
],
"[::-1] inverse la chaîne ; radar est un palindrome."
]
]
},
{
"id": "conditions",
"n": "Débutant",
"t": "Conditions",
"d": "if, elif, else, match",
"L": [
[
"if / elif / else",
"Le bloc indenté (4 espaces) s'exécute si la condition est vraie. Python teste dans l'ordre et s'arrête à la première condition vraie.",
"note = 13\nif note >= 16:\n    print(\"Très bien\")\nelif note >= 12:\n    print(\"Assez bien\")\nelif note >= 10:\n    print(\"Passable\")\nelse:\n    print(\"Ajourné\")",
"Assez bien"
],
[
"L'indentation compte",
"En Python, c'est l'indentation qui définit les blocs. Une ligne non indentée après un `if` est en dehors du bloc : elle s'exécute toujours.",
"x = 3\nif x > 5:\n    print(\"grand\")\nprint(\"fin\")",
"fin"
],
[
"Condition sur une ligne",
"`valeur_si_vrai if condition else valeur_si_faux`.",
"age = 20\nstatut = \"majeur\" if age >= 18 else \"mineur\"\nprint(statut)",
"majeur"
],
[
"match (Python 3.10+)",
"`match` compare une valeur à plusieurs motifs. `|` signifie « ou », `_` est le cas par défaut.",
"jour = \"sam\"\nmatch jour:\n    case \"sam\" | \"dim\":\n        print(\"week-end\")\n    case _:\n        print(\"semaine\")",
"week-end"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"n = 15\nif n > 10:\n    print(\"grand\")\nelif n > 5:\n    print(\"moyen\")\nelse:\n    print(\"petit\")",
[
"grand",
"moyen",
"grand\nmoyen",
"petit"
],
"Python s'arrête à la première condition vraie."
],
[
"f",
"Quel mot-clé signifie « sinon si » ?",
"if note >= 16:\n    print(\"Très bien\")\n___ note >= 10:\n    print(\"Admis\")",
[
"elif"
],
"elif = else + if."
],
[
"o",
"Que va afficher ce code ?",
"note = 10\nprint(\"admis\" if note >= 10 else \"ajourné\")",
[
"admis",
"ajourné",
"True",
"Erreur"
],
"10 >= 10 est vrai."
],
[
"q",
"Où est l'erreur dans : if x = 5:",
"",
[
"Il faut == pour comparer",
"Il manque des parenthèses",
"if doit être en majuscule",
"Il ne faut pas de :"
],
"= affecte, == compare."
],
[
"o",
"Que va afficher ce code ?",
"age = 17\nif age >= 18:\n    print(\"majeur\")\nprint(\"fin\")",
[
"fin",
"majeur\nfin",
"majeur",
"Rien"
],
"print(\"fin\") est hors du bloc if."
]
]
},
{
"id": "for",
"n": "Débutant",
"t": "Boucle for",
"d": "range, parcours, enumerate",
"L": [
[
"Parcourir une séquence",
"`for` prend chaque élément d'une liste, d'une chaîne, etc., un par un.",
"for fruit in [\"mangue\", \"orange\"]:\n    print(fruit)",
"mangue\norange"
],
[
"range",
"`range(fin)`, `range(début, fin)`, `range(début, fin, pas)`. La fin est toujours exclue. Le pas peut être négatif.",
"for i in range(3):\n    print(i, end=\" \")\nprint()\nfor i in range(10, 0, -3):\n    print(i, end=\" \")",
"0 1 2 \n10 7 4 1 "
],
[
"Accumuler",
"On initialise une variable avant la boucle, puis on la met à jour à chaque tour.",
"notes = [12, 15, 9]\ntotal = 0\nfor n in notes:\n    total += n\nprint(\"Moyenne :\", total / len(notes))",
"Moyenne : 12.0"
],
[
"enumerate",
"Donne l'index ET l'élément à chaque tour.",
"for i, c in enumerate(\"abc\"):\n    print(i, c)",
"0 a\n1 b\n2 c"
],
[
"Boucles imbriquées",
"Une boucle dans une boucle : la boucle intérieure fait tous ses tours à chaque tour de l'extérieure.",
"for i in range(1, 4):\n    print(\"*\" * i)",
"*\n**\n***"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"for i in range(3):\n    print(i, end=\" \")",
[
"0 1 2",
"1 2 3",
"0 1 2 3",
"3"
],
"range(3) produit 0, 1, 2."
],
[
"o",
"Que va afficher ce code ?",
"print(list(range(2, 10, 3)))",
[
"[2, 5, 8]",
"[2, 5, 8, 11]",
"[3, 6, 9]",
"[2, 3, 4]"
],
"On part de 2, pas de 3, sans atteindre 10."
],
[
"o",
"Que va afficher ce code ?",
"total = 0\nfor n in [1, 2, 3, 4]:\n    total += n\nprint(total)",
[
"10",
"4",
"24",
"0"
],
"1 + 2 + 3 + 4 = 10."
],
[
"f",
"Complète la boucle.",
"for lettre ___ \"abc\":\n    print(lettre)",
[
"in"
],
"for … in … parcourt une séquence."
],
[
"o",
"Que va afficher ce code ?",
"for i, x in enumerate([7, 8]):\n    print(i + x, end=\" \")",
[
"7 9",
"0 1",
"7 8",
"1 9"
],
"0 + 7 = 7, puis 1 + 8 = 9."
]
]
},
{
"id": "while",
"n": "Débutant",
"t": "While, break, continue",
"d": "Contrôler les boucles",
"L": [
[
"while",
"Répète tant que la condition est vraie. Il faut faire évoluer la variable, sinon c'est une boucle infinie.",
"n = 1\nwhile n < 50:\n    n *= 3\nprint(n)",
"81"
],
[
"break",
"Sort immédiatement de la boucle.",
"for n in range(20, 100):\n    if n % 7 == 0:\n        print(\"Premier multiple de 7 :\", n)\n        break",
"Premier multiple de 7 : 21"
],
[
"continue",
"Passe directement au tour suivant.",
"for i in range(6):\n    if i % 2:\n        continue\n    print(i, end=\" \")",
"0 2 4 "
],
[
"else sur une boucle",
"Le `else` d'une boucle s'exécute seulement si la boucle n'a PAS été interrompue par `break`.",
"for x in [1, 3, 5]:\n    if x % 2 == 0:\n        break\nelse:\n    print(\"aucun pair\")",
"aucun pair"
],
[
"Menu avec while True",
"Motif classique : une boucle infinie dont on sort avec `break`.",
"choix = [\"1\", \"2\", \"q\"]  # simule les saisies\ni = 0\nwhile True:\n    c = choix[i]; i += 1\n    if c == \"q\":\n        print(\"Au revoir\")\n        break\n    print(\"Option\", c)",
"Option 1\nOption 2\nAu revoir"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"i = 0\nwhile i < 3:\n    i += 1\nprint(i)",
[
"3",
"2",
"4",
"0"
],
"La boucle s'arrête quand i vaut 3."
],
[
"o",
"Que va afficher ce code ?",
"for i in range(5):\n    if i == 3:\n        break\n    print(i, end=\"\")",
[
"012",
"0123",
"01234",
"3"
],
"break sort de la boucle à i = 3."
],
[
"o",
"Que va afficher ce code ?",
"for i in range(5):\n    if i % 2 == 0:\n        continue\n    print(i, end=\"\")",
[
"13",
"024",
"01234",
"1"
],
"Les pairs sont sautés."
],
[
"q",
"Que fait while True: sans break ?",
"",
[
"Une boucle infinie",
"Rien",
"Une seule itération",
"Une erreur de syntaxe"
],
"La condition est toujours vraie."
],
[
"o",
"Que va afficher ce code ?",
"for x in [2, 4]:\n    if x == 3:\n        break\nelse:\n    print(\"fini\")",
[
"fini",
"Rien",
"2 4",
"Erreur"
],
"Pas de break, donc le else s'exécute."
]
]
},
{
"id": "listes",
"n": "Débutant",
"t": "Listes",
"d": "Créer, modifier, trier, copier",
"L": [
[
"Créer et accéder",
"Une liste est ordonnée et modifiable. Index et slicing fonctionnent comme pour les chaînes.",
"L = [10, 20, 30, 40]\nL[0] = 5\nprint(L, L[-1], L[1:3])",
"[5, 20, 30, 40] 40 [20, 30]"
],
[
"Ajouter et retirer",
"`append(x)` ajoute à la fin, `insert(i, x)` à une position, `remove(x)` retire la première occurrence, `pop()` retire et renvoie le dernier élément.",
"L = [\"a\", \"b\"]\nL.append(\"c\")\nL.insert(0, \"z\")\nL.remove(\"b\")\nx = L.pop()\nprint(L, x)",
"['z', 'a'] c"
],
[
"Trier et chercher",
"`sort()` trie la liste sur place, `sorted()` renvoie une nouvelle liste. `in` teste la présence. `len`, `min`, `max`, `sum` fonctionnent sur les listes.",
"L = [4, 1, 3]\nprint(sorted(L), L)\nL.sort(reverse=True)\nprint(L, max(L), sum(L), 3 in L)",
"[1, 3, 4] [4, 1, 3]\n[4, 3, 1] 4 8 True"
],
[
"Attention aux références",
"`b = a` ne copie pas la liste : les deux noms désignent la MÊME liste. Pour copier : `a.copy()` ou `a[:]`.",
"a = [1, 2]\nb = a\nc = a.copy()\na.append(3)\nprint(b, c)",
"[1, 2, 3] [1, 2]"
],
[
"Listes de listes",
"Une liste peut contenir des listes : c'est une matrice.",
"m = [[1, 2], [3, 4]]\nprint(m[1][0])\nfor ligne in m:\n    print(sum(ligne))",
"3\n3\n7"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"L = [10, 20, 30]\nL.append(40)\nprint(len(L))",
[
"4",
"3",
"40",
"5"
],
"append ajoute un élément."
],
[
"o",
"Que va afficher ce code ?",
"L = [3, 1, 2]\nL.sort()\nprint(L)",
[
"[1, 2, 3]",
"[3, 2, 1]",
"[3, 1, 2]",
"None"
],
"sort trie sur place."
],
[
"o",
"Que va afficher ce code ?",
"a = [1, 2]\nb = a\nb.append(3)\nprint(a)",
[
"[1, 2, 3]",
"[1, 2]",
"[3]",
"Erreur"
],
"a et b désignent la même liste."
],
[
"o",
"Que va afficher ce code ?",
"L = [5, 6, 7]\nx = L.pop()\nprint(x, L)",
[
"7 [5, 6]",
"5 [6, 7]",
"7 [5, 6, 7]",
"[5, 6] 7"
],
"pop retire et renvoie le dernier."
],
[
"o",
"Que va afficher ce code ?",
"L = [3, 1, 2]\nprint(L.sort())",
[
"None",
"[1, 2, 3]",
"[3, 1, 2]",
"Erreur"
],
"sort() modifie la liste et renvoie None. Pour obtenir une liste triée, utilise sorted(L)."
]
]
},
{
"id": "tuples-sets",
"n": "Intermédiaire",
"t": "Tuples & ensembles",
"d": "Données fixes, sans doublons",
"L": [
[
"Tuples",
"Comme une liste, mais immuable. Pratique pour des données fixes et pour le déballage.",
"point = (3, 4)\nx, y = point\nprint(x + y, len(point))",
"7 2"
],
[
"Le tuple à un élément",
"C'est la virgule qui fait le tuple, pas les parenthèses.",
"a = (5)\nb = (5,)\nprint(type(a), type(b))",
"<class 'int'> <class 'tuple'>"
],
[
"Ensembles (set)",
"Pas d'ordre, pas de doublons. Le test d'appartenance `in` est très rapide.",
"s = {3, 1, 3, 2}\ns.add(5)\nprint(len(s), 3 in s)",
"4 True"
],
[
"Opérations d'ensembles",
"`|` union, `&` intersection, `-` différence.",
"a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a & b, a - b)\nprint(sorted(a | b))",
"{2, 3} {1}\n[1, 2, 3, 4]"
],
[
"Supprimer les doublons",
"Astuce classique : passer par un set.",
"L = [5, 1, 5, 2, 1]\nprint(sorted(set(L)))",
"[1, 2, 5]"
]
],
"q": [
[
"q",
"t = (1, 2, 3) puis t[0] = 9. Que se passe-t-il ?",
"",
[
"TypeError : un tuple est immuable",
"t devient (9, 2, 3)",
"t devient [9, 2, 3]",
"Rien"
],
"Un tuple ne peut pas être modifié."
],
[
"o",
"Que va afficher ce code ?",
"print(len({1, 2, 2, 3, 3}))",
[
"3",
"5",
"2",
"Erreur"
],
"Un set ne garde pas les doublons."
],
[
"o",
"Que va afficher ce code ?",
"t = (5)\nprint(type(t))",
[
"<class 'int'>",
"<class 'tuple'>",
"<class 'list'>",
"Erreur"
],
"Sans virgule, ce sont juste des parenthèses de calcul."
],
[
"o",
"Que va afficher ce code ?",
"a = {1, 2, 3}\nb = {3, 4}\nprint(a & b)",
[
"{3}",
"{1, 2, 3, 4}",
"{1, 2}",
"set()"
],
"& donne les éléments communs."
]
]
},
{
"id": "dicts",
"n": "Intermédiaire",
"t": "Dictionnaires",
"d": "Clés, valeurs, comptage",
"L": [
[
"Clés et valeurs",
"Un dict associe des clés (uniques) à des valeurs. On lit et on modifie avec `d[cle]`.",
"etu = {\"nom\": \"Ali\", \"note\": 14}\netu[\"note\"] = 16\netu[\"ville\"] = \"Kindia\"\nprint(etu[\"note\"], len(etu))",
"16 3"
],
[
"Lire sans erreur",
"`d[cle]` lève `KeyError` si la clé n'existe pas. `d.get(cle, defaut)` renvoie une valeur par défaut à la place.",
"d = {\"a\": 1}\nprint(d.get(\"b\", 0))\nprint(\"a\" in d)",
"0\nTrue"
],
[
"Parcourir",
"`keys()`, `values()` et `items()` (paires clé-valeur).",
"prix = {\"riz\": 500, \"huile\": 1200}\nfor k, v in prix.items():\n    print(k, \"→\", v)",
"riz → 500\nhuile → 1200"
],
[
"Supprimer",
"`del d[cle]` supprime ; `d.pop(cle)` supprime et renvoie la valeur.",
"d = {\"x\": 1, \"y\": 2}\nv = d.pop(\"x\")\nprint(v, d)",
"1 {'y': 2}"
],
[
"Compter avec un dict",
"Motif très courant en algorithmique.",
"compte = {}\nfor m in \"ababc\":\n    compte[m] = compte.get(m, 0) + 1\nprint(compte)",
"{'a': 2, 'b': 2, 'c': 1}"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"d = {\"nom\": \"Ali\", \"age\": 20}\nprint(d[\"age\"])",
[
"20",
"age",
"Ali",
"Erreur"
],
"On accède par la clé."
],
[
"o",
"Que va afficher ce code ?",
"d = {\"a\": 1}\nprint(d.get(\"b\", 0))",
[
"0",
"None",
"Erreur KeyError",
"1"
],
"get renvoie la valeur par défaut."
],
[
"q",
"Quelle erreur provoque d[\"z\"] si la clé z n'existe pas ?",
"",
[
"KeyError",
"IndexError",
"ValueError",
"NameError"
],
"Clé absente = KeyError."
],
[
"o",
"Que va afficher ce code ?",
"c = {}\nfor x in \"aab\":\n    c[x] = c.get(x, 0) + 1\nprint(c[\"a\"])",
[
"2",
"1",
"3",
"Erreur"
],
"'a' apparaît deux fois."
],
[
"o",
"Que va afficher ce code ?",
"d = {\"x\": 1}\nd[\"y\"] = 2\nprint(list(d.keys()))",
[
"['x', 'y']",
"['y', 'x']",
"['x']",
"Erreur"
],
"Une nouvelle clé s'ajoute à la fin."
]
]
},
{
"id": "fonctions",
"n": "Intermédiaire",
"t": "Fonctions",
"d": "def, return, paramètres",
"L": [
[
"Définir et appeler",
"`def nom(params):` suivi d'un bloc indenté. `return` renvoie une valeur et termine la fonction.",
"def aire(l, L):\n    return l * L\n\nprint(aire(3, 4))",
"12"
],
[
"Sans return",
"Une fonction sans `return` renvoie `None`.",
"def salue(n):\n    print(\"Salut\", n)\n\nr = salue(\"Awa\")\nprint(r)",
"Salut Awa\nNone"
],
[
"Valeurs par défaut et arguments nommés",
"Un paramètre peut avoir une valeur par défaut. À l'appel, on peut nommer les arguments dans n'importe quel ordre.",
"def puissance(x, n=2):\n    return x ** n\n\nprint(puissance(3), puissance(2, 5), puissance(n=3, x=2))",
"9 32 8"
],
[
"Renvoyer plusieurs valeurs",
"On renvoie en réalité un tuple, que l'on déballe.",
"def min_max(L):\n    return min(L), max(L)\n\na, b = min_max([4, 9, 1])\nprint(a, b)",
"1 9"
],
[
"Docstring",
"Une chaîne juste sous le `def` documente la fonction.",
"def double(x):\n    \"\"\"Renvoie le double de x.\"\"\"\n    return 2 * x\n\nprint(double.__doc__)",
"Renvoie le double de x."
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"def carre(x):\n    return x * x\nprint(carre(4))",
[
"16",
"8",
"4",
"None"
],
"return renvoie le résultat."
],
[
"o",
"Que va afficher ce code ?",
"def f(a, b=2):\n    return a + b\nprint(f(3), f(3, 5))",
[
"5 8",
"5 5",
"8 8",
"Erreur"
],
"b=2 est utilisé seulement si on ne donne pas b."
],
[
"o",
"Que va afficher ce code ?",
"def g():\n    print(\"hi\")\nr = g()\nprint(r)",
[
"hi\nNone",
"hi\nhi",
"None",
"hi"
],
"Sans return, la fonction renvoie None."
],
[
"f",
"Complète pour définir une fonction.",
"___ moyenne(a, b):\n    return (a + b) / 2",
[
"def"
],
"def définit une fonction."
],
[
"o",
"Que va afficher ce code ?",
"def f():\n    return 1\n    print(\"après\")\nprint(f())",
[
"1",
"après\n1",
"1\naprès",
"None"
],
"return termine la fonction : la ligne suivante n'est jamais exécutée."
]
]
},
{
"id": "portee-args",
"n": "Intermédiaire",
"t": "Portée & arguments avancés",
"d": "local, global, *args, **kwargs",
"L": [
[
"Portée locale",
"Une variable créée dans une fonction est locale : elle n'existe pas dehors et ne modifie pas une variable globale du même nom.",
"x = 5\ndef f():\n    x = 1\n    return x\nprint(f(), x)",
"1 5"
],
[
"global",
"Permet de modifier une variable globale depuis une fonction. À utiliser rarement : préfère renvoyer une valeur.",
"compteur = 0\ndef inc():\n    global compteur\n    compteur += 1\ninc(); inc()\nprint(compteur)",
"2"
],
[
"*args",
"Récupère un nombre variable d'arguments positionnels dans un tuple.",
"def somme(*nombres):\n    return sum(nombres)\nprint(somme(1, 2, 3), somme())",
"6 0"
],
[
"**kwargs",
"Récupère les arguments nommés dans un dictionnaire.",
"def profil(**infos):\n    for k, v in infos.items():\n        print(k, \"=\", v)\nprofil(nom=\"Ali\", age=20)",
"nom = Ali\nage = 20"
],
[
"Déballer à l'appel",
"`*` déballe une liste en arguments, `**` déballe un dict en arguments nommés.",
"def f(a, b, c):\n    return a + b * c\nL = [1, 2, 3]\nd = {\"a\": 1, \"b\": 0, \"c\": 9}\nprint(f(*L), f(**d))",
"7 1"
],
[
"Piège : valeur par défaut mutable",
"La valeur par défaut est créée UNE seule fois. Une liste par défaut est donc partagée entre les appels. Solution : `L=None` puis `if L is None: L = []`.",
"def ajoute(x, L=[]):\n    L.append(x)\n    return L\nprint(ajoute(1))\nprint(ajoute(2))",
"[1]\n[1, 2]"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"x = 5\ndef h():\n    x = 1\nh()\nprint(x)",
[
"5",
"1",
"None",
"Erreur"
],
"Le x de la fonction est local."
],
[
"o",
"Que va afficher ce code ?",
"def f(*a):\n    print(type(a))\nf(1, 2)",
[
"<class 'tuple'>",
"<class 'list'>",
"<class 'int'>",
"<class 'dict'>"
],
"*args regroupe les arguments dans un tuple."
],
[
"o",
"Que va afficher ce code ?",
"def f(**k):\n    print(k)\nf(x=1)",
[
"{'x': 1}",
"x=1",
"(x, 1)",
"Erreur"
],
"**kwargs est un dictionnaire."
],
[
"o",
"Que va afficher ce code ?",
"def f(a, b):\n    return a - b\nprint(f(*[10, 3]))",
[
"7",
"-7",
"[7]",
"Erreur"
],
"* déballe la liste en a=10, b=3."
],
[
"q",
"Pourquoi éviter def f(L=[]) ?",
"",
[
"La même liste est partagée entre tous les appels",
"C'est une erreur de syntaxe",
"Les listes sont interdites en paramètre",
"La liste est copiée à chaque appel"
],
"La valeur par défaut est créée une seule fois, à la définition."
]
]
},
{
"id": "exceptions",
"n": "Intermédiaire",
"t": "Exceptions",
"d": "try, except, else, finally, raise",
"L": [
[
"try / except",
"On essaie un bloc ; si une erreur survient, on la gère au lieu de laisser le programme planter.",
"try:\n    n = int(\"abc\")\nexcept ValueError:\n    print(\"Ce n'est pas un nombre\")",
"Ce n'est pas un nombre"
],
[
"Erreurs courantes",
"`ValueError` (mauvaise valeur), `TypeError` (mauvais type), `ZeroDivisionError`, `IndexError`, `KeyError`, `NameError`, `FileNotFoundError`. `as e` récupère le message.",
"try:\n    print(\"a\" + 1)\nexcept TypeError as e:\n    print(\"Erreur :\", e)",
"Erreur : can only concatenate str (not \"int\") to str"
],
[
"else et finally",
"`else` s'exécute s'il n'y a pas eu d'erreur ; `finally` s'exécute toujours (utile pour libérer une ressource).",
"try:\n    r = 10 / 2\nexcept ZeroDivisionError:\n    print(\"div par 0\")\nelse:\n    print(\"résultat\", r)\nfinally:\n    print(\"terminé\")",
"résultat 5.0\nterminé"
],
[
"Lever une erreur et créer la sienne",
"`raise` déclenche une exception. On crée sa propre exception en héritant de `Exception`.",
"class SoldeInsuffisant(Exception):\n    pass\n\ndef retirer(solde, m):\n    if m > solde:\n        raise SoldeInsuffisant(\"solde trop bas\")\n    return solde - m\n\ntry:\n    retirer(100, 500)\nexcept SoldeInsuffisant as e:\n    print(\"Refusé :\", e)",
"Refusé : solde trop bas"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"try:\n    print(1 / 0)\nexcept ZeroDivisionError:\n    print(\"oups\")",
[
"oups",
"0",
"inf",
"Le programme plante"
],
"L'erreur est capturée."
],
[
"q",
"Quelle erreur lève int(\"abc\") ?",
"",
[
"ValueError",
"TypeError",
"NameError",
"SyntaxError"
],
"Bon type, mauvaise valeur."
],
[
"o",
"Que va afficher ce code ?",
"try:\n    x = int(\"7\")\nexcept ValueError:\n    print(\"err\")\nelse:\n    print(x * 2)\nfinally:\n    print(\"fin\")",
[
"14\nfin",
"err\nfin",
"14",
"77\nfin"
],
"Pas d'erreur : else puis finally."
],
[
"q",
"L = [1, 2] puis L[5]. Quelle erreur ?",
"",
[
"IndexError",
"KeyError",
"ValueError",
"Aucune"
],
"L'index 5 n'existe pas."
],
[
"f",
"Complète pour déclencher une erreur.",
"if age < 0:\n    ___ ValueError(\"âge invalide\")",
[
"raise"
],
"raise lève une exception."
]
]
},
{
"id": "fichiers",
"n": "Intermédiaire",
"t": "Fichiers & JSON",
"d": "open, with, lire, écrire",
"L": [
[
"Écrire dans un fichier",
"`open(nom, mode)` : `\"w\"` écrit (efface le contenu existant), `\"a\"` ajoute à la fin, `\"r\"` lit (par défaut). `with` ferme le fichier automatiquement. Précise `encoding=\"utf-8\"` pour les accents.",
"with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Ali;14\\n\")\n    f.write(\"Awa;17\\n\")\nprint(\"écrit\")",
"écrit"
],
[
"Lire un fichier",
"`read()` lit tout d'un coup, `readlines()` donne une liste de lignes, et on peut boucler directement sur le fichier ligne par ligne.",
"with open(\"notes.txt\", encoding=\"utf-8\") as f:\n    for ligne in f:\n        nom, note = ligne.strip().split(\";\")\n        print(nom, int(note) + 1)",
"Ali 15\nAwa 18",
1
],
[
"Fichier introuvable",
"Ouvrir en lecture un fichier qui n'existe pas lève `FileNotFoundError`.",
"try:\n    open(\"absent.txt\")\nexcept FileNotFoundError:\n    print(\"Fichier introuvable\")",
"Fichier introuvable"
],
[
"JSON",
"Le module `json` sauvegarde des dicts et des listes dans un fichier texte, puis les relit.",
"import json\ndata = {\"nom\": \"Ali\", \"notes\": [12, 15]}\nwith open(\"data.json\", \"w\") as f:\n    json.dump(data, f)\nwith open(\"data.json\") as f:\n    print(json.load(f)[\"notes\"])",
"[12, 15]"
]
],
"q": [
[
"q",
"Que fait le mode \"w\" sur un fichier qui existe déjà ?",
"",
[
"Il efface son contenu puis écrit",
"Il ajoute à la fin",
"Il lève une erreur",
"Il le lit"
],
"Pour ajouter sans effacer, utilise \"a\"."
],
[
"q",
"Quel est l'intérêt principal de with open(...) as f ?",
"",
[
"Le fichier est fermé automatiquement",
"Le fichier est plus rapide",
"On peut lire et écrire en même temps",
"Le fichier est chiffré"
],
"with garantit la fermeture, même en cas d'erreur."
],
[
"f",
"Quel mode ouvre un fichier pour AJOUTER à la fin ?",
"open(\"log.txt\", \"___\")",
[
"a"
],
"a = append (ajouter)."
],
[
"o",
"Que va afficher ce code ?",
"import json\nprint(json.dumps({\"a\": [1, 2]}))",
[
"{\"a\": [1, 2]}",
"{'a': [1, 2]}",
"a: [1, 2]",
"Erreur"
],
"JSON utilise des guillemets doubles."
]
]
},
{
"id": "modules",
"n": "Intermédiaire",
"t": "Modules & bibliothèque standard",
"d": "import, __name__, pip",
"L": [
[
"import",
"Un module est un fichier Python réutilisable. On peut importer le module entier, une seule fonction, ou lui donner un alias.",
"import math\nfrom random import randint\nimport datetime as dt\nprint(math.pi > 3, math.floor(2.7))",
"True 2"
],
[
"La bibliothèque standard",
"Python fournit beaucoup de modules prêts à l'emploi : `math`, `random`, `datetime`, `os`, `sys`, `json`, `statistics`…",
"import statistics\nprint(statistics.mean([10, 12, 17]))\nprint(statistics.median([3, 9, 4]))",
"13\n4"
],
[
"Créer son module",
"Tout fichier `.py` est un module. Si `outils.py` contient une fonction, on l'importe depuis un autre fichier du même dossier.",
"# fichier outils.py\ndef tva(prix):\n    return prix * 1.18\n\n# fichier main.py\nfrom outils import tva\nprint(tva(100))",
"118.0"
],
[
"if __name__ == \"__main__\"",
"Ce bloc ne s'exécute que si le fichier est lancé directement, pas quand il est importé par un autre fichier.",
"def main():\n    print(\"Programme lancé\")\n\nif __name__ == \"__main__\":\n    main()",
"Programme lancé"
],
[
"pip : paquets externes",
"`pip install nom` (dans le terminal, pas dans Python) installe une bibliothèque externe, par exemple `requests` ou `pandas`.",
"# Dans le terminal :\n# pip install requests",
""
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"import math\nprint(math.sqrt(16))",
[
"4.0",
"4",
"16",
"256"
],
"sqrt renvoie un float."
],
[
"f",
"Complète pour utiliser le module random.",
"___ random\nprint(random.randint(1, 6))",
[
"import"
],
"import charge un module."
],
[
"q",
"Quelle valeur prend __name__ quand on lance le fichier directement ?",
"",
[
"\"__main__\"",
"Le nom du fichier",
"None",
"\"main\""
],
"Quand le fichier est importé, __name__ vaut le nom du module."
],
[
"q",
"Où tape-t-on pip install requests ?",
"",
[
"Dans le terminal",
"Dans un fichier .py",
"Dans print()",
"Dans un fichier JSON"
],
"pip est un outil en ligne de commande."
]
]
},
{
"id": "comprehensions",
"n": "Intermédiaire",
"t": "Compréhensions & zip",
"d": "Écrire court et lisible",
"L": [
[
"Compréhension de liste",
"`[expression for x in itérable if condition]` : une façon courte de construire une liste.",
"carres = [x ** 2 for x in range(6)]\npairs = [x for x in carres if x % 2 == 0]\nprint(carres, pairs)",
"[0, 1, 4, 9, 16, 25] [0, 4, 16]"
],
[
"Dict et set en compréhension",
"Même idée avec des accolades.",
"noms = [\"ali\", \"awa\", \"sekou\"]\nprint({n: len(n) for n in noms})\nprint({len(n) for n in noms})",
"{'ali': 3, 'awa': 3, 'sekou': 5}\n{3, 5}"
],
[
"zip",
"Parcourt plusieurs séquences en parallèle.",
"noms = [\"Ali\", \"Awa\"]\nnotes = [14, 17]\nfor n, x in zip(noms, notes):\n    print(n, x)\nprint(dict(zip(noms, notes)))",
"Ali 14\nAwa 17\n{'Ali': 14, 'Awa': 17}"
],
[
"any, all, sum",
"Avec une condition, très pratique pour tester une liste.",
"notes = [12, 8, 15]\nprint(any(n < 10 for n in notes), all(n >= 10 for n in notes))\nprint(sum(1 for n in notes if n >= 10))",
"True False\n2"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"print([x * 2 for x in range(4)])",
[
"[0, 2, 4, 6]",
"[2, 4, 6, 8]",
"[0, 1, 2, 3]",
"[0, 2, 4, 6, 8]"
],
"x * 2 pour x de 0 à 3."
],
[
"o",
"Que va afficher ce code ?",
"print([x for x in range(10) if x % 3 == 0])",
[
"[0, 3, 6, 9]",
"[3, 6, 9]",
"[0, 3, 6]",
"[1, 4, 7]"
],
"Multiples de 3, 0 compris."
],
[
"o",
"Que va afficher ce code ?",
"print(list(zip(\"ab\", [1, 2, 3])))",
[
"[('a', 1), ('b', 2)]",
"[('a', 1), ('b', 2), (None, 3)]",
"['a1', 'b2']",
"Erreur"
],
"zip s'arrête à la séquence la plus courte."
],
[
"o",
"Que va afficher ce code ?",
"print({x: x * x for x in [1, 2]})",
[
"{1: 1, 2: 4}",
"[1, 4]",
"{1, 4}",
"{1: 2, 2: 4}"
],
"Compréhension de dictionnaire clé: valeur."
]
]
},
{
"id": "classes",
"n": "Avancé",
"t": "Classes & objets",
"d": "__init__, self, méthodes, attributs",
"L": [
[
"Classe et objet",
"Une classe est un plan ; un objet (une instance) est construit à partir de ce plan. `__init__` initialise les attributs ; `self` désigne l'objet lui-même.",
"class Etudiant:\n    def __init__(self, nom, note):\n        self.nom = nom\n        self.note = note\n\ne = Etudiant(\"Awa\", 15)\nprint(e.nom, e.note)",
"Awa 15"
],
[
"Méthodes",
"Ce sont des fonctions définies dans la classe ; leur premier paramètre est toujours `self`.",
"class Compte:\n    def __init__(self, solde=0):\n        self.solde = solde\n    def deposer(self, m):\n        self.solde += m\n    def retirer(self, m):\n        if m > self.solde:\n            print(\"Solde insuffisant\")\n        else:\n            self.solde -= m\n\nc = Compte()\nc.deposer(500)\nc.retirer(800)\nprint(c.solde)",
"Solde insuffisant\n500"
],
[
"Attributs de classe",
"Définis directement dans la classe, ils sont partagés par toutes les instances.",
"class Chien:\n    espece = \"canis\"\n    nb = 0\n    def __init__(self, nom):\n        self.nom = nom\n        Chien.nb += 1\n\na, b = Chien(\"Rex\"), Chien(\"Max\")\nprint(a.espece, Chien.nb)",
"canis 2"
],
[
"Encapsulation",
"Par convention, un attribut qui commence par `_` est interne. Avec `__` (deux soulignés), Python renomme l'attribut pour le protéger.",
"class Coffre:\n    def __init__(self):\n        self.__code = 1234\n\nc = Coffre()\ntry:\n    print(c.__code)\nexcept AttributeError:\n    print(\"inaccessible\")",
"inaccessible"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n    def aboyer(self):\n        return self.nom + \" : Wouf\"\n\nc = Chien(\"Rex\")\nprint(c.aboyer())",
[
"Rex : Wouf",
"Chien : Wouf",
"nom : Wouf",
"Erreur"
],
"La méthode utilise self.nom."
],
[
"q",
"À quoi sert __init__ ?",
"",
[
"Initialiser l'objet à sa création",
"Supprimer l'objet",
"Afficher l'objet",
"Importer la classe"
],
"C'est le constructeur."
],
[
"q",
"Dans une méthode, que désigne self ?",
"",
[
"L'objet qui appelle la méthode",
"La classe parente",
"Le module",
"Une variable globale"
],
"self est l'instance courante."
],
[
"o",
"Que va afficher ce code ?",
"class A:\n    n = 0\n    def __init__(self):\n        A.n += 1\n\nA(); A(); A()\nprint(A.n)",
[
"3",
"0",
"1",
"Erreur"
],
"n est un attribut de classe partagé."
]
]
},
{
"id": "heritage",
"n": "Avancé",
"t": "Héritage & polymorphisme",
"d": "super(), redéfinition, isinstance",
"L": [
[
"Hériter",
"Une classe fille reçoit les attributs et méthodes de sa classe mère, et peut en redéfinir.",
"class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def parler(self):\n        return \"...\"\n\nclass Chat(Animal):\n    def parler(self):\n        return \"Miaou\"\n\nc = Chat(\"Tom\")\nprint(c.nom, c.parler())",
"Tom Miaou"
],
[
"super()",
"Appelle la méthode de la classe mère, le plus souvent dans `__init__`.",
"class Personne:\n    def __init__(self, nom):\n        self.nom = nom\n\nclass Etudiant(Personne):\n    def __init__(self, nom, filiere):\n        super().__init__(nom)\n        self.filiere = filiere\n\ne = Etudiant(\"Sekou\", \"NTIC\")\nprint(e.nom, e.filiere)",
"Sekou NTIC"
],
[
"Polymorphisme",
"Des objets de classes différentes répondent à la même méthode, chacun à sa façon. Le code qui les utilise n'a pas besoin de connaître leur classe.",
"class Carre:\n    def __init__(self, c): self.c = c\n    def aire(self): return self.c ** 2\n\nclass Cercle:\n    def __init__(self, r): self.r = r\n    def aire(self): return round(3.14 * self.r ** 2, 1)\n\nfor f in [Carre(2), Cercle(1)]:\n    print(type(f).__name__, f.aire())",
"Carre 4\nCercle 3.1"
],
[
"isinstance et issubclass",
"Vérifient la relation entre un objet et une classe (héritage compris).",
"print(isinstance(c, Animal), isinstance(c, Chat))\nprint(issubclass(Chat, Animal))",
"True True\nTrue",
1
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"class A:\n    def f(self):\n        return \"A\"\nclass B(A):\n    pass\nprint(B().f())",
[
"A",
"B",
"None",
"Erreur"
],
"B hérite de f() de A."
],
[
"o",
"Que va afficher ce code ?",
"class A:\n    def f(self):\n        return \"A\"\nclass B(A):\n    def f(self):\n        return \"B\" + super().f()\nprint(B().f())",
[
"BA",
"B",
"A",
"AB"
],
"super().f() appelle la version de A."
],
[
"q",
"Que renvoie isinstance(Chat(\"Tom\"), Animal) si Chat hérite d'Animal ?",
"",
[
"True",
"False",
"Chat",
"Erreur"
],
"Un Chat est aussi un Animal."
],
[
"f",
"Complète pour appeler le constructeur de la classe mère.",
"class Etudiant(Personne):\n    def __init__(self, nom):\n        ___().__init__(nom)",
[
"super"
],
"super() donne accès à la classe mère."
]
]
},
{
"id": "magiques",
"n": "Avancé",
"t": "Méthodes spéciales & propriétés",
"d": "__str__, __add__, @property",
"L": [
[
"__str__",
"`__str__` définit ce qu'affiche `print()` pour un objet. (`__repr__` donne la représentation technique.)",
"class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __str__(self):\n        return f\"({self.x}, {self.y})\"\n\nprint(Point(2, 3))",
"(2, 3)"
],
[
"Surcharger les opérateurs",
"`__add__` pour `+`, `__eq__` pour `==`, `__lt__` pour `<`, `__len__` pour `len()`.",
"class Vecteur:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __add__(self, o):\n        return Vecteur(self.x + o.x, self.y + o.y)\n    def __eq__(self, o):\n        return (self.x, self.y) == (o.x, o.y)\n\nv = Vecteur(1, 2) + Vecteur(3, 4)\nprint(v.x, v.y, v == Vecteur(4, 6))",
"4 6 True"
],
[
"@property",
"Permet d'utiliser une méthode comme un attribut, et de contrôler les valeurs à l'écriture.",
"class Produit:\n    def __init__(self, prix):\n        self.prix = prix\n    @property\n    def prix(self):\n        return self._prix\n    @prix.setter\n    def prix(self, v):\n        if v < 0:\n            raise ValueError(\"prix négatif\")\n        self._prix = v\n\np = Produit(100)\np.prix = 150\nprint(p.prix)",
"150"
],
[
"@classmethod et @staticmethod",
"`classmethod` reçoit la classe (`cls`), souvent pour créer des objets autrement. `staticmethod` ne reçoit ni l'objet ni la classe.",
"class Date:\n    def __init__(self, j, m, a):\n        self.j, self.m, self.a = j, m, a\n    @classmethod\n    def depuis_texte(cls, s):\n        j, m, a = map(int, s.split(\"/\"))\n        return cls(j, m, a)\n    @staticmethod\n    def bissextile(a):\n        return a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)\n\nd = Date.depuis_texte(\"14/12/2026\")\nprint(d.a, Date.bissextile(2024))",
"2026 True"
]
],
"q": [
[
"q",
"Quelle méthode spéciale est appelée par l'opérateur + ?",
"",
[
"__add__",
"__plus__",
"__sum__",
"__init__"
],
"a + b appelle a.__add__(b)."
],
[
"o",
"Que va afficher ce code ?",
"class Boite:\n    def __init__(self):\n        self.items = [1, 2, 3]\n    def __len__(self):\n        return len(self.items)\nprint(len(Boite()))",
[
"3",
"1",
"0",
"Erreur"
],
"len() appelle __len__."
],
[
"o",
"Que va afficher ce code ?",
"class P:\n    def __str__(self):\n        return \"Je suis P\"\nprint(P())",
[
"Je suis P",
"<__main__.P object>",
"P",
"None"
],
"print utilise __str__."
],
[
"q",
"Quel décorateur permet de lire une méthode comme un attribut (p.prix au lieu de p.prix()) ?",
"",
[
"@property",
"@staticmethod",
"@classmethod",
"@attribute"
],
"@property transforme la méthode en attribut calculé."
]
]
},
{
"id": "fonctionnel",
"n": "Avancé",
"t": "Lambda, map, filter, closures",
"d": "Les fonctions sont des objets",
"L": [
[
"Les fonctions sont des objets",
"On peut les ranger dans une variable ou une liste, et les passer en argument.",
"def crier(t): return t.upper()\ndef chuchoter(t): return t.lower()\n\nfor f in [crier, chuchoter]:\n    print(f(\"Salut\"))",
"SALUT\nsalut"
],
[
"lambda",
"Une fonction anonyme d'une seule expression. Très utilisée avec `key=` pour trier.",
"double = lambda x: x * 2\nprint(double(7))\netus = [(\"Ali\", 14), (\"Awa\", 17), (\"Sekou\", 11)]\nprint(sorted(etus, key=lambda e: e[1], reverse=True)[0])",
"14\n('Awa', 17)"
],
[
"map et filter",
"`map` applique une fonction à chaque élément, `filter` garde ceux qui passent un test. On peut souvent les remplacer par des compréhensions.",
"L = [1, 2, 3, 4]\nprint(list(map(lambda x: x * 10, L)))\nprint(list(filter(lambda x: x % 2 == 0, L)))",
"[10, 20, 30, 40]\n[2, 4]"
],
[
"Fermetures (closures)",
"Une fonction interne se souvient des variables de la fonction qui l'a créée. `nonlocal` permet de les modifier.",
"def multiplicateur(n):\n    def f(x):\n        return x * n\n    return f\n\ntriple = multiplicateur(3)\nprint(triple(5))\n\ndef compteur():\n    c = 0\n    def inc():\n        nonlocal c\n        c += 1\n        return c\n    return inc\n\nk = compteur()\nk(); k()\nprint(k())",
"15\n3"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"print(sorted([\"kiwi\", \"ananas\", \"riz\"], key=len))",
[
"['riz', 'kiwi', 'ananas']",
"['ananas', 'kiwi', 'riz']",
"['kiwi', 'riz', 'ananas']",
"[3, 4, 6]"
],
"Le tri se fait sur la longueur."
],
[
"o",
"Que va afficher ce code ?",
"print(list(map(str.upper, [\"a\", \"b\"])))",
[
"['A', 'B']",
"['a', 'b']",
"AB",
"Erreur"
],
"map applique str.upper à chaque élément."
],
[
"o",
"Que va afficher ce code ?",
"def f(n):\n    return lambda x: x + n\nadd5 = f(5)\nprint(add5(10))",
[
"15",
"5",
"10",
"Erreur"
],
"La lambda se souvient de n = 5."
],
[
"o",
"Que va afficher ce code ?",
"print(max([\"Ali\", \"Ibrahima\", \"Awa\"], key=len))",
[
"Ibrahima",
"Ali",
"Awa",
"8"
],
"key=len : le plus long."
]
]
},
{
"id": "generateurs",
"n": "Avancé",
"t": "Itérateurs & générateurs",
"d": "iter, next, yield",
"L": [
[
"Itérables et itérateurs",
"`iter()` crée un itérateur, `next()` donne l'élément suivant. À la fin, `StopIteration` est levée (ou la valeur par défaut est renvoyée). C'est ce que fait `for` en coulisses.",
"it = iter([10, 20])\nprint(next(it), next(it))\nprint(next(it, \"fini\"))",
"10 20\nfini"
],
[
"yield",
"Une fonction qui contient `yield` est un générateur : elle produit les valeurs une à une, à la demande, sans tout stocker en mémoire. Elle reprend là où elle s'était arrêtée.",
"def compte_a_rebours(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor x in compte_a_rebours(3):\n    print(x, end=\" \")",
"3 2 1 "
],
[
"Générateurs infinis",
"Comme rien n'est calculé à l'avance, un générateur peut être infini.",
"def pairs():\n    n = 0\n    while True:\n        yield n\n        n += 2\n\ng = pairs()\nprint([next(g) for _ in range(4)])",
"[0, 2, 4, 6]"
],
[
"Expressions génératrices",
"Comme une compréhension, mais entre parenthèses : les valeurs sont produites à la demande. Un générateur ne se parcourt qu'une seule fois.",
"g = (x * x for x in range(3))\nprint(list(g))\nprint(list(g))\nprint(sum(x for x in range(5)))",
"[0, 1, 4]\n[]\n10"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"def g():\n    yield 1\n    yield 2\nprint(list(g()))",
[
"[1, 2]",
"1",
"[1]",
"Erreur"
],
"list() consomme toutes les valeurs."
],
[
"o",
"Que va afficher ce code ?",
"g = (x for x in range(3))\nprint(sum(g), sum(g))",
[
"3 0",
"3 3",
"0 0",
"Erreur"
],
"Un générateur épuisé ne produit plus rien."
],
[
"q",
"Quel est le principal avantage d'un générateur ?",
"",
[
"Il produit les valeurs à la demande, sans tout garder en mémoire",
"Il est toujours plus court à écrire",
"Il trie les valeurs",
"Il peut être parcouru plusieurs fois"
],
"Idéal pour de gros volumes ou des suites infinies."
],
[
"f",
"Complète pour faire un générateur.",
"def carres(n):\n    for i in range(n):\n        ___ i * i",
[
"yield"
],
"yield produit une valeur et met la fonction en pause."
]
]
},
{
"id": "decorateurs",
"n": "Avancé",
"t": "Décorateurs",
"d": "@, wraps, décorateurs paramétrés",
"L": [
[
"Principe",
"Un décorateur est une fonction qui prend une fonction et renvoie une version modifiée. `@deco` au-dessus d'un `def` équivaut à `f = deco(f)`.",
"def annonce(f):\n    def wrapper():\n        print(\"Avant\")\n        f()\n        print(\"Après\")\n    return wrapper\n\n@annonce\ndef bonjour():\n    print(\"Bonjour\")\n\nbonjour()",
"Avant\nBonjour\nAprès"
],
[
"Avec arguments",
"On utilise `*args, **kwargs` pour accepter n'importe quels arguments, et `functools.wraps` pour garder le nom et la doc de la fonction d'origine.",
"import functools\n\ndef trace(f):\n    @functools.wraps(f)\n    def wrapper(*args, **kwargs):\n        r = f(*args, **kwargs)\n        print(f\"{f.__name__}{args} = {r}\")\n        return r\n    return wrapper\n\n@trace\ndef add(a, b):\n    return a + b\n\nadd(2, 3)",
"add(2, 3) = 5"
],
[
"Décorateur paramétré",
"Une fonction qui renvoie un décorateur : trois niveaux de fonctions.",
"def repeter(n):\n    def deco(f):\n        def wrapper(*a):\n            for _ in range(n):\n                f(*a)\n        return wrapper\n    return deco\n\n@repeter(3)\ndef ping():\n    print(\"ping\", end=\" \")\n\nping()",
"ping ping ping "
],
[
"Cas réel : chronométrer",
"Les décorateurs servent à ajouter un comportement commun (journalisation, cache, contrôle d'accès, chronométrage) sans toucher au code de la fonction.",
"import time\n\ndef chrono(f):\n    def w(*a, **k):\n        t = time.perf_counter()\n        r = f(*a, **k)\n        print(f\"{f.__name__} : {time.perf_counter() - t:.1f} s\")\n        return r\n    return w\n\n@chrono\ndef lent():\n    time.sleep(0.2)\n\nlent()",
"lent : 0.2 s"
]
],
"q": [
[
"q",
"@deco au-dessus de def f(): équivaut à…",
"",
[
"f = deco(f)",
"deco = f(deco)",
"f = deco",
"deco(f()) "
],
"Le décorateur remplace f par ce qu'il renvoie."
],
[
"o",
"Que va afficher ce code ?",
"def d(f):\n    def w():\n        return f() * 2\n    return w\n\n@d\ndef n():\n    return 5\n\nprint(n())",
[
"10",
"5",
"None",
"Erreur"
],
"w appelle n() puis multiplie par 2."
],
[
"q",
"À quoi sert functools.wraps ?",
"",
[
"Garder le nom et la doc de la fonction décorée",
"Rendre la fonction plus rapide",
"Empêcher les erreurs",
"Décorer une classe"
],
"Sans wraps, f.__name__ vaudrait \"wrapper\"."
],
[
"o",
"Que va afficher ce code ?",
"def d(f):\n    def w():\n        print(\"[\", end=\"\")\n        f()\n        print(\"]\")\n    return w\n\n@d\ndef x():\n    print(\"x\", end=\"\")\n\nx()",
[
"[x]",
"x[]",
"[]x",
"x"
],
"Le wrapper entoure l'appel de f."
]
]
},
{
"id": "contextes",
"n": "Expert",
"t": "Gestionnaires de contexte",
"d": "with, __enter__, __exit__, contextlib",
"L": [
[
"Pourquoi with ?",
"`with` garantit qu'une ressource est libérée (fichier, connexion, verrou) même si une erreur survient au milieu.",
"with open(\"demo.txt\", \"w\") as f:\n    f.write(\"ok\")\nprint(f.closed)",
"True"
],
[
"Créer le sien avec une classe",
"`__enter__` s'exécute à l'entrée du bloc, `__exit__` à la sortie, même en cas d'exception. Si `__exit__` renvoie `True`, l'exception est étouffée.",
"class Bloc:\n    def __enter__(self):\n        print(\"ouverture\")\n        return self\n    def __exit__(self, type_, val, tb):\n        print(\"fermeture\")\n        return False\n\nwith Bloc():\n    print(\"travail\")",
"ouverture\ntravail\nfermeture"
],
[
"Même en cas d'erreur",
"La fermeture a lieu avant que l'erreur remonte.",
"try:\n    with Bloc():\n        raise ValueError(\"boom\")\nexcept ValueError:\n    print(\"erreur remontée\")",
"ouverture\nfermeture\nerreur remontée",
1
],
[
"contextlib.contextmanager",
"Version courte : un générateur avec un seul `yield`. Le code avant `yield` est l'entrée, le code après est la sortie.",
"from contextlib import contextmanager\n\n@contextmanager\ndef balise(nom):\n    print(f\"<{nom}>\")\n    yield\n    print(f\"</{nom}>\")\n\nwith balise(\"p\"):\n    print(\"texte\")",
"<p>\ntexte\n</p>"
]
],
"q": [
[
"q",
"Quelle méthode est appelée à la sortie d'un bloc with ?",
"",
[
"__exit__",
"__enter__",
"__close__",
"__del__"
],
"__exit__ est toujours appelée, même en cas d'erreur."
],
[
"q",
"Si __exit__ renvoie True, que devient l'exception du bloc ?",
"",
[
"Elle est étouffée (ignorée)",
"Elle remonte quand même",
"Elle devient une ValueError",
"Le programme s'arrête"
],
"Renvoyer True indique que l'exception est gérée."
],
[
"o",
"Que va afficher ce code ?",
"from contextlib import contextmanager\n\n@contextmanager\ndef c():\n    print(\"A\", end=\"\")\n    yield\n    print(\"C\", end=\"\")\n\nwith c():\n    print(\"B\", end=\"\")",
[
"ABC",
"BAC",
"ACB",
"AC"
],
"Avant yield, le bloc, puis après yield."
],
[
"q",
"Combien de yield doit contenir un @contextmanager ?",
"",
[
"Exactement un",
"Aucun",
"Au moins deux",
"Autant qu'on veut"
],
"Le yield sépare l'entrée de la sortie."
]
]
},
{
"id": "typage",
"n": "Expert",
"t": "Typage & dataclasses",
"d": "Annotations, @dataclass",
"L": [
[
"Annotations de type",
"Elles indiquent les types attendus. Python ne les vérifie PAS à l'exécution ; ce sont les éditeurs et des outils comme `mypy` qui les contrôlent.",
"def moyenne(notes: list[float]) -> float:\n    return sum(notes) / len(notes)\n\nprint(moyenne([12, 16]))",
"14.0"
],
[
"Types courants",
"`int | None` (valeur ou rien), `dict[str, int]`, `tuple[int, ...]`, `Callable`…",
"def trouver(d: dict[str, int], cle: str) -> int | None:\n    return d.get(cle)\n\nprint(trouver({\"a\": 1}, \"z\"))",
"None"
],
[
"@dataclass",
"Génère automatiquement `__init__`, `__repr__` et `__eq__` à partir des champs annotés. Pour une liste par défaut, on utilise `field(default_factory=list)`.",
"from dataclasses import dataclass, field\n\n@dataclass\nclass Produit:\n    nom: str\n    prix: float\n    tags: list[str] = field(default_factory=list)\n\np = Produit(\"Riz\", 500)\nprint(p)\nprint(p == Produit(\"Riz\", 500))",
"Produit(nom='Riz', prix=500, tags=[])\nTrue"
],
[
"Dataclass figée",
"`frozen=True` rend l'objet immuable, et donc utilisable comme clé de dict ou dans un set.",
"@dataclass(frozen=True)\nclass Point:\n    x: int\n    y: int\n\np = Point(1, 2)\ntry:\n    p.x = 5\nexcept Exception as e:\n    print(type(e).__name__)",
"FrozenInstanceError",
1
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"def f(x: int) -> int:\n    return x * 2\nprint(f(\"ab\"))",
[
"abab",
"Erreur TypeError",
"4",
"None"
],
"Les annotations ne sont pas vérifiées à l'exécution."
],
[
"q",
"Que génère @dataclass automatiquement ?",
"",
[
"__init__, __repr__ et __eq__",
"Seulement __init__",
"Une base de données",
"Des tests"
],
"On écrit seulement les champs."
],
[
"q",
"Pourquoi field(default_factory=list) plutôt que tags: list = [] ?",
"",
[
"Pour que chaque objet ait sa propre liste",
"Pour aller plus vite",
"Pour que la liste soit triée",
"C'est la même chose"
],
"Même piège que les valeurs par défaut mutables."
],
[
"q",
"Que signifie int | None ?",
"",
[
"Un entier ou None",
"Un entier OU logique",
"Un entier positif",
"Une erreur"
],
"Équivaut à Optional[int]."
]
]
},
{
"id": "collections",
"n": "Expert",
"t": "collections & itertools",
"d": "Counter, defaultdict, deque, combinaisons",
"L": [
[
"Counter",
"Compte les éléments d'un itérable. `most_common(n)` donne les n plus fréquents.",
"from collections import Counter\nc = Counter(\"mississippi\")\nprint(c[\"s\"], c.most_common(2))",
"4 [('i', 4), ('s', 4)]"
],
[
"defaultdict",
"Un dict qui crée automatiquement une valeur par défaut pour une clé absente.",
"from collections import defaultdict\ngroupes = defaultdict(list)\nfor nom, cl in [(\"Ali\", \"L1\"), (\"Awa\", \"L2\"), (\"Sekou\", \"L1\")]:\n    groupes[cl].append(nom)\nprint(dict(groupes))",
"{'L1': ['Ali', 'Sekou'], 'L2': ['Awa']}"
],
[
"namedtuple et deque",
"`namedtuple` : un tuple avec des noms de champs. `deque` : une file rapide aux deux bouts.",
"from collections import namedtuple, deque\nP = namedtuple(\"P\", \"x y\")\np = P(3, 4)\nprint(p.x + p.y)\nq = deque([1, 2, 3])\nq.appendleft(0)\nq.pop()\nprint(list(q))",
"7\n[0, 1, 2]"
],
[
"itertools",
"Outils pour combiner : enchaîner, produit cartésien, combinaisons, permutations.",
"from itertools import chain, product, combinations, permutations\nprint(list(chain([1, 2], [3])))\nprint(list(product(\"ab\", [0, 1])))\nprint(list(combinations(\"abc\", 2)))\nprint(len(list(permutations(\"abc\"))))",
"[1, 2, 3]\n[('a', 0), ('a', 1), ('b', 0), ('b', 1)]\n[('a', 'b'), ('a', 'c'), ('b', 'c')]\n6"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"from collections import Counter\nprint(Counter([1, 1, 2])[1])",
[
"2",
"1",
"3",
"Erreur"
],
"Le nombre 1 apparaît deux fois."
],
[
"o",
"Que va afficher ce code ?",
"from collections import defaultdict\nd = defaultdict(int)\nd[\"x\"] += 1\nprint(d[\"x\"], d[\"y\"])",
[
"1 0",
"1 Erreur",
"1 None",
"0 0"
],
"int() vaut 0 pour toute clé absente."
],
[
"o",
"Que va afficher ce code ?",
"from itertools import combinations\nprint(len(list(combinations(range(4), 2))))",
[
"6",
"12",
"4",
"8"
],
"C(4, 2) = 6."
],
[
"q",
"Quelle structure est optimisée pour ajouter et retirer aux DEUX bouts ?",
"",
[
"deque",
"list",
"tuple",
"set"
],
"list.insert(0, x) est lent sur de grandes listes ; deque.appendleft est rapide."
]
]
},
{
"id": "recursion",
"n": "Expert",
"t": "Récursion & performance",
"d": "Cas de base, mémoïsation, complexité",
"L": [
[
"Récursion",
"Une fonction qui s'appelle elle-même. Il faut toujours un cas de base qui arrête les appels.",
"def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(5))",
"120"
],
[
"Limite de récursion",
"Python limite la profondeur des appels (par défaut 1000). Au-delà : `RecursionError`.",
"import sys\nprint(sys.getrecursionlimit())",
"1000"
],
[
"Mémoïsation avec lru_cache",
"Mémorise les résultats déjà calculés. Fibonacci passe d'un temps exponentiel à un temps linéaire.",
"from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(80))",
"23416728348467685"
],
[
"Complexité",
"Le choix de la structure compte : chercher dans une liste est O(n), dans un set ou un dict O(1) en moyenne. Trier coûte O(n log n).",
"import time\nL = list(range(1_000_000))\nS = set(L)\nt = time.perf_counter(); 999_999 in L; a = time.perf_counter() - t\nt = time.perf_counter(); 999_999 in S; b = time.perf_counter() - t\nprint(\"set plus rapide :\", b < a)",
"set plus rapide : True"
]
],
"q": [
[
"o",
"Que va afficher ce code ?",
"def s(n):\n    if n == 0:\n        return 0\n    return n + s(n - 1)\nprint(s(4))",
[
"10",
"4",
"24",
"Erreur"
],
"4 + 3 + 2 + 1 + 0."
],
[
"q",
"Que se passe-t-il avec une fonction récursive sans cas de base ?",
"",
[
"RecursionError",
"Une boucle infinie silencieuse",
"Elle renvoie None",
"Rien"
],
"La limite de profondeur est atteinte."
],
[
"q",
"Complexité moyenne de x in mon_set ?",
"",
[
"O(1)",
"O(n)",
"O(log n)",
"O(n²)"
],
"Un set utilise une table de hachage."
],
[
"q",
"À quoi sert @lru_cache ?",
"",
[
"Mémoriser les résultats déjà calculés",
"Limiter la mémoire utilisée",
"Paralléliser la fonction",
"Trier les arguments"
],
"C'est de la mémoïsation."
]
]
},
{
"id": "asyncio",
"n": "Expert",
"t": "Programmation asynchrone",
"d": "async, await, asyncio.gather",
"L": [
[
"Pourquoi l'asynchrone ?",
"Quand un programme attend beaucoup (réseau, disque, API), l'asynchrone permet de lancer d'autres tâches pendant l'attente, dans un seul thread.",
"# Synchrone : 3 requêtes de 1 s = 3 s\n# Asynchrone : 3 requêtes de 1 s ≈ 1 s",
""
],
[
"async et await",
"`async def` crée une coroutine ; `await` attend un résultat sans bloquer les autres tâches. `asyncio.run()` lance la boucle d'événements.",
"import asyncio\n\nasync def saluer():\n    await asyncio.sleep(0.5)\n    print(\"Bonjour\")\n\nasyncio.run(saluer())",
"Bonjour"
],
[
"Lancer en parallèle avec gather",
"`asyncio.gather` exécute plusieurs coroutines en même temps et renvoie leurs résultats dans l'ordre.",
"import asyncio, time\n\nasync def tache(nom, d):\n    await asyncio.sleep(d)\n    return nom\n\nasync def main():\n    t = time.perf_counter()\n    r = await asyncio.gather(tache(\"A\", 1), tache(\"B\", 1))\n    print(r, round(time.perf_counter() - t))\n\nasyncio.run(main())",
"['A', 'B'] 1"
],
[
"Piège : time.sleep",
"`time.sleep()` bloque tout le programme. Dans du code asynchrone, on utilise `await asyncio.sleep()`. Appeler une coroutine sans `await` ne l'exécute pas : on obtient juste un objet coroutine.",
"import asyncio\n\nasync def f():\n    return 42\n\nc = f()\nprint(type(c).__name__)\nprint(asyncio.run(c))",
"coroutine\n42"
]
],
"q": [
[
"q",
"3 tâches de 2 s lancées avec asyncio.gather durent environ…",
"",
[
"2 s",
"6 s",
"3 s",
"0 s"
],
"Les attentes se chevauchent."
],
[
"f",
"Complète pour attendre une coroutine.",
"async def main():\n    r = ___ telecharger()",
[
"await"
],
"await attend le résultat sans bloquer."
],
[
"q",
"Que renvoie f() si f est déclarée avec async def, sans await ?",
"",
[
"Un objet coroutine, non exécuté",
"Sa valeur de retour",
"None",
"Une erreur immédiate"
],
"Il faut await ou asyncio.run pour l'exécuter."
],
[
"q",
"Dans une coroutine, pourquoi éviter time.sleep() ?",
"",
[
"Il bloque toute la boucle d'événements",
"Il n'existe pas",
"Il est trop précis",
"Il lève une erreur"
],
"Utilise await asyncio.sleep()."
]
]
},
{
"id": "pro",
"n": "Expert",
"t": "Tests & bonnes pratiques",
"d": "assert, pytest, PEP 8, venv",
"L": [
[
"assert",
"Vérifie qu'une condition est vraie, sinon lève `AssertionError`. Pratique pour des tests rapides.",
"def carre(x):\n    return x * x\n\nassert carre(3) == 9\nassert carre(-2) == 4\nprint(\"Tests OK\")",
"Tests OK"
],
[
"pytest",
"On écrit des fonctions `test_...` dans un fichier `test_xxx.py`, puis on lance `pytest` dans le terminal. Chaque test est vérifié séparément.",
"# fichier test_calcul.py\nfrom calcul import carre\n\ndef test_carre():\n    assert carre(3) == 9\n\ndef test_negatif():\n    assert carre(-2) == 4",
"2 passed"
],
[
"PEP 8 : le style officiel",
"4 espaces d'indentation, `snake_case` pour les variables et fonctions, `PascalCase` pour les classes, `MAJUSCULES` pour les constantes, lignes d'environ 79 caractères, noms explicites.",
"TAUX_INTERET = 0.05\n\nclass CompteEpargne:\n    def calculer_interets(self, montant_initial):\n        return montant_initial * TAUX_INTERET",
""
],
[
"Environnements virtuels",
"Chaque projet a ses propres paquets, isolés des autres. On note les dépendances dans `requirements.txt`.",
"# Dans le terminal\npython -m venv .venv\nsource .venv/bin/activate   # Windows : .venv\\Scripts\\activate\npip install requests\npip freeze > requirements.txt",
""
],
[
"Le Zen de Python",
"`import this` affiche les principes de Python. Deux à retenir : le simple vaut mieux que le complexe, et la lisibilité compte.",
"import this",
""
]
],
"q": [
[
"q",
"Quelle erreur lève assert 1 == 2 ?",
"",
[
"AssertionError",
"ValueError",
"TypeError",
"Aucune"
],
"assert lève AssertionError si la condition est fausse."
],
[
"q",
"Selon PEP 8, quel nom convient à une fonction ?",
"",
[
"calculer_moyenne",
"CalculerMoyenne",
"CALCULER_MOYENNE",
"calculerMoyenne"
],
"snake_case pour les fonctions et variables."
],
[
"q",
"Par quoi doit commencer le nom d'une fonction de test pour pytest ?",
"",
[
"test_",
"check_",
"assert_",
"Test"
],
"pytest découvre automatiquement les fonctions test_."
],
[
"q",
"À quoi sert requirements.txt ?",
"",
[
"Lister les paquets du projet pour les réinstaller",
"Écrire les tests",
"Configurer PEP 8",
"Lancer le programme"
],
"pip install -r requirements.txt réinstalle tout."
]
]
}
];
