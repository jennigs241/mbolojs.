const nom = prompt("Quel est votre nom ?");
const sexe = prompt("Quel est votre sexe ? (homme/femme)");

if (sexe && sexe.toLowerCase() === "homme") {
  alert("Bonjour monsieur " + nom);
} else if (sexe && sexe.toLowerCase() === "femme") {
  alert("Bonjour madame " + nom);
} else {
  alert("Sexe non valide");
}