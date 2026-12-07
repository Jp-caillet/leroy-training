const panier = [
  { nom: "Clavier", prix: 49.9, quantite: 1 },
  { nom: "Souris", prix: 19.9, quantite: 2 },
  { nom: "Câble", prix: 5, quantite: 3 },
];

function totalPanier(articles) {
  let total = 0;
  for (const article of articles) {
    total += article.prix * article.quantite;
  }
  return total;
}

function nombreArticles(articles) {
  let nombre = 0;
  for (const article of articles) {
    nombre += article.quantite;
  }
  return nombre;
}

function appliquerRemise(total, code) {
  if (code === "PROMO10") {
    return total - total * 0.1;
  }
  return total;
}

function formaterPrix(montant) {
  return `${montant.toFixed(2)} €`;
}

const total = totalPanier(panier);
console.log(`Articles : ${nombreArticles(panier)}`);
console.log(`Total : ${formaterPrix(total)}`);
console.log(`Avec le code FAUX : ${formaterPrix(appliquerRemise(total, "FAUX"))}`);
console.log(`Avec le code PROMO10 : ${formaterPrix(appliquerRemise(total, "PROMO10"))}`);

// Question 1 : node ne peut pas lire des propriétés qui ne sont pas définies (ici 'prix' et 'quantite' à l'intérieur de la fonction totalPanier) dans le fichier panier.js à la ligne 10.

// Question 3 : ESLint trouve un bug à la ligne 24 : "PROMO10" est ici une valeur donnée à code qu'on ne réutilise pas dans la fonction,
// au lieu d'être une condition pour l'argument qui sera rentrée en paramètre lors de l'utilisation de la fonction.

// Question 4 :

// Bug	Symptôme	                                Cause	                                Comment je l'ai trouvé	                                Correction
//
//
// 1    TypeError quand je lance                    prix et quantite non définis            En lançant node panier.js.                              J'ai transformé la boucle (for let i...)
//      node panier.js                                                                      J'ai ensuite utilisé le débogueur                       en for (const article of articles) comme
//                                                                                                                                                  dans la fonction nombreArticles
//
// 2   console.log(`Articles...);                   pour souris, quantite = "2"             En inspectant le fichier                                J'ai remplacé "2" par 2. Le résultat est
//     donne 123 au lieu de 6                       (string) au lieu de 2 (number)                                                                  donc correct.
//
// 3   console.log(`Avec le code PROMO10...)        dans la fonction appliquerRemise :      En utilisant ESLint                                     Pour donner une condition j'ai remplacé
//     et console.log(`Avec le code FAUX...)        if (code = "...") donne une valeur                                                              if (code = "...") par if (code === "...")
//     affichent le même résultat                   à code au lieu de lui donner une
//                                                  condition
//
// 4   console.log(`Avec le code PROMO10...)        le calcul dans la boucle de la          En inspectant la fonction appliquer Remise              Il fallait faire total - total * 0.1
//     affiche 10.47 € au lieu de 94.23 €           fonction appliquerRemise était                                                                  et non pas total * 0.1
//                                                  faux

// Question 5 et 6 : Certains bugs font planter le programme parce que pendant ces bugs le programme ne peut juste pas continuer son exécution tant qu'ils ne sont pas corrigés.
// Dans le 1er bug par exemple, le programme ne peut pas continuer si la fonction totalPanier n'est pas exécuter. Mais elle ne peut pas être exécuter les propriétés prix et quantité ne sont pas définies.
// Dans le 2ème bug, même si le résultat n'est pas celui attendu, il peut exécuter le programme et afficher un résultat incorrect.
// Le fait que quantite de "Souris" soit mal défini n'empêche pas le calcul de se faire. En faisant 1 + "2" il convertit automatiquement le 1 en string pour l'ajouter à la string "2".
// Ce qui donne 12 au lieu de 3.

// Question 7 : = est utilisé pour définir une constante ou une variable. === est utilisé lors d'une condition, généralement lors d'un if ou while.

// Question 8 : Le point d'arrêt permet d'utiliser le débogueur qui lui nous montre ce que le programme fait étape par étape à la ligne du point d'arrêt. On peut donc voir plus clairement ce que le
// programme comprend du code existant, ce qui nous permet de voir où est l'erreur dans la logique du code.
