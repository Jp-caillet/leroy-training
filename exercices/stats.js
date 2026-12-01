const stats = {
  moyenne: moyenne2(nombres),
  minimum: minimum(nombres), // remplace par le nom de tes fonctions
  maximum: maximum(nombres),
  notesSuperieuresADix: notesSuperieuresADix(nombres),
};

document.querySelector("#tableau").textContent = `Notes : ${nombres.join(", ")}`;
document.querySelector("#moyenne").textContent = `Moyenne : ${stats.moyenne}`;
document.querySelector("#minimum").textContent = `Minimum : ${stats.minimum}`;
document.querySelector("#maximum").textContent = `Maximum : ${stats.maximum}`;
document.querySelector("#notesSuperieuresADix").textContent =
  `Notes supérieures à 10 : ${stats.notesSuperieuresADix.join(", ")}`;
