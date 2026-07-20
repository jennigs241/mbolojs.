const moyenne = Number(prompt("Entrez la moyenne de l'élève :"));

if (moyenne >= 0 && moyenne < 10) {
  alert("Échec");
} else if (moyenne >= 10 && moyenne < 12) {
  alert("Passable");
} else if (moyenne >= 12 && moyenne < 14) {
  alert("Assez-bien");
} else if (moyenne >= 14 && moyenne < 16) {
  alert("Bien");
} else if (moyenne >= 16 && moyenne <= 20) {
  alert("Très bien");
} else {
  alert("Veuillez entrer une moyenne entre 0 et 20.");
}