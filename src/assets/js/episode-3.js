const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  const nombre1 = Number(prompt("Entrez le premier nombre :"));
  const nombre2 = Number(prompt("Entrez le deuxième nombre :"));
  const somme = nombre1 + nombre2;

  alert("La somme est : " + somme);
});