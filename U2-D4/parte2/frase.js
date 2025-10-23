const parole = ["interfacce web", "single page app", "app native"];
const container = document.getElementById("parole");
let current = 0;

function animateWord() {
  // Pulisce il contenitore
  container.innerHTML = "";

  // Crea un nuovo elemento span con la parola corrente
  const wordElement = document.createElement("span");
  wordElement.className = "word";
  wordElement.textContent = parole[current];

  // Aggiunge al contenitore
  container.appendChild(wordElement);

  // Forza reflow e applica animazione
  wordElement.offsetHeight; 
  wordElement.style.animation = "scorrimentoLento 1.5s linear forwards";

  // Passa alla prossima parola
  current = (current + 1) % parole.length;

  // Richiama ricorsivamente dopo 1,5 secondi
  setTimeout(animateWord, 1500);
}

// Avvia loop
animateWord();
