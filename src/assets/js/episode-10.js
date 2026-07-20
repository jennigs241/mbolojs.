const montant = Number(prompt("Entrez le montant de la facture :"));

let totalAPayer;

if (montant > 40000) {
  const remise = montant * 0.10;      // 10 % du montant
  totalAPayer = montant - remise;     // montant - remise
} else {
  totalAPayer = montant;
}

alert("Total à payer : " + totalAPayer + " F");