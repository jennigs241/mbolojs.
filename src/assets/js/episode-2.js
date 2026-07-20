const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  const nom = prompt("Quel est votre nom ?");
  if (nom !== null && nom.trim() !== "") {
    alert("Bonjour " + nom);
  }
});