export const runEpisode4 = () => {
  let a = 1;
  let b = 2;

  console.log("Avant permutation :");
  console.log("a =", a);
  console.log("b =", b);

  [a, b] = [b, a];

  console.log("Après permutation :");
  console.log("a =", a);
  console.log("b =", b);
};