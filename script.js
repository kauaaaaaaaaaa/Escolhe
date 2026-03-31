let card = document.getElementById("card");

// Clique no "Sim"
document.querySelector("#yes").addEventListener("click", function () {
  let question = document.getElementById("question");
  let message = document.getElementById("answer");

  card.style.backgroundImage =
    "url('https://img1.picmix.com/output/stamp/normal/5/1/0/1/1171015_f458c.gif')";

  card.style.backgroundSize = "cover";
  card.style.backgroundPosition = "center";

  question.style.display = "none";
  message.style.display = "flex";
});

// Botão "Não" foge dentro do card
document.querySelector("#no").addEventListener("mouseover", function () {
  let cardRect = card.getBoundingClientRect();

  let maxX = card.clientWidth - this.offsetWidth;
  let maxY = card.clientHeight - this.offsetHeight;

  let randomX = Math.random() * maxX;
  let randomY = Math.random() * maxY;

  this.style.position = "absolute";
  this.style.left = randomX + "px";
  this.style.top = randomY + "px";
});