const contacts = [{ nom: "Dupont", email: "dupont@gmail.com", tel: "0612345678" }];

const lister = () => [...contacts];
console.log(lister());

const fontaine = { nom: "Fontaine", email: "fontaine@gmail.com", tel: "0617225359" };
const lebon = { nom: "Lebon", email: "lebon@gmail.com", tel: "0601453781" };

// version destructuring

const ajouter = ({ nom, email, tel }) => {
  if (!email.includes("@")) {
    return "Erreur : l'adresse email est invalide";
  }
  if (contacts.some((contact) => contact.email === email)) {
    return "Erreur : l'adresse email est déjà utilisée";
  }
  contacts.push({ nom, email, tel });
  return contacts;
};

// version classique

// const ajouter = (contact) => {
//   if (contact.email.includes("@") === false) {
//     return "Erreur : l'adresse email est invalide";
//   }
//   if (contacts.find((contactExistant) => contactExistant.email === contact.email)) {
//     return "Erreur : l'adresse email est déjà utilisée";
//   }
//   contacts.push({ ...contact });
//   return contacts;
// };

ajouter(fontaine);
ajouter(lebon);

console.log(contacts);

const rechercher = (nom) => {
  const contact = contacts.find((c) => c.nom.toLowerCase() === nom.toLowerCase());

  if (!contact) {
    return false;
  }
  return contact;
};

console.log(rechercher("DUPONT"));
console.log(rechercher("inconnu"));

// meilleure version :

// const rechercher = (nom) => {
//   const contact = contacts.find(
//     (c) => c.nom.toLowerCase() === nom.toLowerCase()
//   );

//   if (!contact) {
//     return { ok: false, message: "Aucun contact avec ce nom" };
//   }
//   return { ok: true, contact };
// };

// const resultat = rechercher("DUPONT");
// if (resultat.ok) {
//   console.log(resultat.contact);
// } else {
//   console.log(resultat.message);
// }

const supprimer = (emailTape) => {
  const position = contacts.findIndex(({ email }) => email === emailTape);

  if (position === -1) {
    return { ok: false, message: "Cet email n'est pas enregistré" };
  }

  contacts.splice(position, 1);
  return { ok: true, message: "Contact supprimé" };
};

const resultat = supprimer("fontaine@gmail.com");
console.log(resultat.message);

if (!resultat.ok) {
  // gérer l'échec ici
}
console.log(contacts);

// Question 1 : Find ne cherche qu'un seul élément et le renvoie alors que filter refait un tableau avec les éléments qui correspondent à ceux demandés.

// Question 2 : Parce que 2 personnes différentes peuvent avoir le même nom mais pas la même adresse.
// Cependant quelqu'un peut s'inscrire plusieurs fois avec son propre nom tant que ses adresses email sont différentes.
