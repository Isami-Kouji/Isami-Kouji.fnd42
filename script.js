"use strict";

let score = 0;
let addGator;
let scoreDisplay = document.getElementById("score");
const gator = document.getElementById("gator");
const tbody = document.getElementsByTagName("tbody");

function random() {
  const td = document.getElementsByTagName("td");
  const num = Math.floor(Math.random() * 30);
  const place = td[num];

  const img = document.createElement("img");
  img.classList.add("strongGator");
  img.src = "crocodile.png";
  img.width = 120;
  img.height = 80;
  place.appendChild(img);

  const strongGator = document.getElementsByClassName("strongGator")[0];

  strongGator.addEventListener("click", () => {
    score += 1;
    scoreDisplay.textContent = score;
    strongGator.remove();
  });

  setTimeout(() => {
    if (tbody[0].contains(strongGator)) {
      strongGator.remove();
    }
    console.log(strongGator.contains(strongGator));
  }, 900);
}

startButton.addEventListener("click", () => {
  score = 0;
  scoreDisplay.textContent = score;

  addGator = setInterval(random, 1000);

  setTimeout(() => {
    clearInterval(addGator);
    alert(`ゲーム終了！あなたのスコアは${score}です。`);
  }, 60000);
});
