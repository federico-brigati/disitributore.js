// --- VERSIONE BASE (solo numeri) ---
let scelta;

do {
  scelta = Number(prompt("Benvenuto! Cosa vuoi?\n1 - Acqua\n2 - Coca Cola\n3 - Birra"));

  if (scelta === 1) {
    console.log("E' stata selezionata l'acqua");
  } else if (scelta === 2) {
    console.log("E' stata selezionata coca cola");
  } else if (scelta === 3) {
    console.log("E' stata selezionata birra");
  } else {
    console.log("Scelta non valida, riprova.");
  }
} while (scelta !== 1 && scelta !== 2 && scelta !== 3);


// --- VERSIONE EXTRA (accetta qualsiasi input) ---
let input;
let sceltaExtra;

do {
  input = prompt("Benvenuto! Cosa vuoi?\n1 - Acqua\n2 - Coca Cola\n3 - Birra");
  sceltaExtra = Number(input);

  if (isNaN(sceltaExtra) || ![1, 2, 3].includes(sceltaExtra)) {
    console.log("Scelta non valida, riprova.");
  } else if (sceltaExtra === 1) {
    console.log("E' stata selezionata l'acqua");
  } else if (sceltaExtra === 2) {
    console.log("E' stata selezionata coca cola");
  } else if (sceltaExtra === 3) {
    console.log("E' stata selezionata birra");
  }
} while (isNaN(sceltaExtra) || ![1, 2, 3].includes(sceltaExtra));
