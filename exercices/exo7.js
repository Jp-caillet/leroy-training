// const texte = "maxi";
// console.log(texte.split("").reverse().join(""));

const estPalindrome = (texte) => {
  // const errorMsg = "le texte est invalide ";
  // console.assert(typeof texte === "string", { texte, errorMsg });
  // console.assert(texte.length !== 0, { texte, errorMsg });
  if (typeof texte !== "string") {
    return { ok: false, message: "le texte est invalide" };
  }
  if (texte === "") {
    return { ok: false, message: "veuillez rentrer un texte" };
  }
  if (
    texte
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s/g, "")
      .toLowerCase() ===
    texte
      .split("")
      .reverse()
      .join("")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s/g, "")
      .toLowerCase()
  ) {
    return true;
  } else {
    return false;
  }
};

console.log(estPalindrome("Kayak"));
console.log(estPalindrome("Ésope reste ici et se repose"));
console.log(estPalindrome("Bonjour"));
console.log(estPalindrome(""));
console.log(estPalindrome(5));

// const resultat = estPalindrome(0);
// console.log(resultat.message);

const compterVoyelles = (texte) => {
  if (typeof texte !== "string") {
    return { ok: false, message: "le texte est invalide" };
  }
  let total = 0;
  for (const lettre of texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()) {
    if (lettre === "a") {
      total += 1;
    }
    if (lettre === "e") {
      total += 1;
    }
    if (lettre === "i") {
      total += 1;
    }
    if (lettre === "o") {
      total += 1;
    }
    if (lettre === "u") {
      total += 1;
    }
    if (lettre === "y") {
      total += 1;
    }
  }
  return total;
};

console.log(compterVoyelles("Bonjour"));
console.log(compterVoyelles(""));
console.log(compterVoyelles("Aération"));
console.log(compterVoyelles("Je fais une opération"));
console.log(compterVoyelles(6));

// Je n'ai pas trouvé pour cette exercice, j'ai dû demander à Claude la solution (je voulais la réponse j'ai bloqué trop longtemps dessus)

const majusculeChaqueMot = (texte) =>
  texte
    .split(" ")
    .map((mot) => mot.charAt(0).toUpperCase() + mot.slice(1))
    .join(" ");

console.log(majusculeChaqueMot("bonjour le monde"));

// Version replace avec regex :

// const majusculeChaqueMot = (texte) => texte.replace(/\b\w/g, (lettre) => lettre.toUpperCase());

// Meilleure version replace car gère le cas des accents :

// const majusculeChaqueMot = (texte) =>
//   texte.replace(/(^|\s)\S/g, (debut) => debut.toUpperCase());

// Question 1 : split sépare toutes les lettres du texte (luge devient l u g e),
// reverse inverse l'ordre des lettres séparées (l u g e devient e g u l),
// join recolle les lettres pour en faire un mot (e g u l devient egul)

// Question 2 : dans ma version rien de particulier mais j'ai eu la solution grâce à Claude
