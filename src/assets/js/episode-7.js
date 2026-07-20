const ageTexte = prompt("Entrez votre âge :");

if (ageTexte !== null && ageTexte.trim() !== "") {
  const age = Number(ageTexte);

  if (!isNaN(age)) {
    if (age >= 18) {
      alert("Vous êtes majeur");
    } else {
      alert("Vous êtes mineur");
    }
  } else {
    alert("Veuillez entrer un nombre valide.");
  }
}