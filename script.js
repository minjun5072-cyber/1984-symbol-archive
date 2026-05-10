const symbols = [
  {
    title: "WINSTON",
    page: "winston.html",
  },

  {
    title: "BIG BROTHER",
    page: "bigbrother.html",
  },

  {
    title: "TELESCREEN",
    page: "telescreen.html",
  },

  {
    title: "NEWSPEAK",
    page: "newspeak.html",
  },

  {
    title: "DOUBLETHINK",
    page: "doublethink.html",
  },

  {
    title: "JULIA",
    page: "julia.html",
  },

  {
    title: "O'BRIEN",
    page: "obrien.html",
  },

  {
    title: "WAR",
    page: "war.html",
  },

  {
    title: "THE BOOK",
    page: "book.html",
  },
];

const cardSection = document.getElementById("cardSection");

symbols.forEach((symbol) => {
  const card = document.createElement("div");

  card.classList.add("card");

  card.innerHTML = `
    <h2>${symbol.title}</h2>
  `;

  card.addEventListener("click", () => {
    location.href = symbol.page;
  });

  cardSection.appendChild(card);
});

const secretTrigger = document.getElementById("secretTrigger");

let clickCount = 0;

secretTrigger.addEventListener("click", () => {
  clickCount++;

  if (clickCount >= 5) {
    location.href = "logs.html";
  }
});
