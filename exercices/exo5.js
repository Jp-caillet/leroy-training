// Exercice 5

// Version 1 : boucles for

const nombres = [12, 8, 15, 10, 17];

// Moyenne

// let somme = 0;
// let moyenne = 0;
// for (const nombre of nombres) {
//   somme += nombre;
//   moyenne = somme / nombres.length;
// }
// console.log(moyenne);

const moyenne = (tableau) => {
  if (tableau.length === 0) {
    return 0;
  }
  let somme = 0;
  for (const nombre of tableau) {
    somme += nombre;
  }
  return somme / tableau.length;
};

console.log(moyenne(nombres));

// Minimum

const minimumDuTableau = (tableau) => {
  if (tableau.length === 0) {
    return 0;
  }
  let minimum = tableau[0];
  for (const nombre of tableau) {
    if (minimum > nombre) {
      minimum = nombre;
    }
  }
  return minimum;
};

console.log(minimumDuTableau(nombres));

// Maximum

const maximumDuTableau = (tableau) => {
  if (tableau.length === 0) {
    return 0;
  }
  let maximum = tableau[0]; // marche aussi avec let maximum = 0 car pas de nombres négatifs;
  for (const nombre of tableau) {
    if (maximum < nombre) {
      maximum = nombre;
    }
  }
  return maximum;
};

console.log(maximumDuTableau(nombres));

// Notes strictement supérieures à 10

const notesSuperieuresADix = (tableau) => {
  if (tableau.length === 0) {
    return 0;
  }
  let notes = [];
  for (const nombre of tableau) {
    if (nombre > 10) {
      notes.push(nombre);
    }
  }
  return notes;
};

console.log(notesSuperieuresADix(nombres));

// Version 2 : filter, reduce et map

// Moyenne

const moyenne2 = (tableau) =>
  tableau.length === 0 ? 0 : tableau.reduce((total, n) => total + n, 0) / tableau.length;

console.log(moyenne2(nombres));

// Minimum

const minimum = (tableau) => {
  if (tableau.length === 0) {
    return 0;
  }
  return tableau.reduce((min, n) => (n < min ? n : min), tableau[0]);
};

console.log(minimum(nombres));

// Maximum

const maximum = (tableau) => {
  if (tableau.length === 0) {
    return 0;
  }
  return tableau.reduce((max, n) => (n > max ? n : max), tableau[0]);
};

console.log(maximum(nombres));

// Notes strictement supérieures à 10

const notesSuperieuresADixFilter = (tableau) => {
  if (tableau.length === 0) {
    return 0;
  }
  return tableau.filter((n) => n > 10);
};

console.log(notesSuperieuresADixFilter(nombres));

console.log(nombres);

// Question 1 : dans moyenne, reduce reçoit (total, élément (n ici)) pour nous donner un nouveau total en additionant total + n (0 étant la valeur départ ici).
// A la fin il ne renvoie qu'une valeur qui est total.
// Pour minimum il reçoit un min et un n (valeur de départ étant tableau[0]) et répond à la question : n est plus petit que min ? Oui, alors renvoie n, sinon renvoie min.

// Question 2 : parce que filter renvoie un nouveau tableau contenant uniquement les éléments pour lesquels la fonction renvoie true
