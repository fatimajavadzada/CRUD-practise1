const imageInp = document.getElementById("imageInp");
const titleInp = document.getElementById("titleInp");
const descInp = document.getElementById("descInp");
const priceInp = document.getElementById("priceInp");
const addForm = document.getElementById("addForm");
const basketCount = document.getElementById("basketCount");

const basketItems = localStorage.getItem("basketItems")
  ? JSON.parse(localStorage.getItem("basketItems"))
  : [];

basketCount.innerHTML = basketItems.length;

class Game {
  constructor(image, title, description, price) {
    this.image = image;
    this.title = title;
    this.description = description;
    this.price = price;
  }
}

function addNewGame(image, title, description, price) {
  const newGame = new Game(image, title, description, price);
  axios
    .post("http://localhost:3000/games", newGame)
    .then((res) => {
      alert("Game added successfully!");
    })
    .catch((err) => {
      alert("Something went wrong");
    });
}

addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const imageVal = imageInp.value;
  const titleVal = titleInp.value;
  const descVal = descInp.value;
  const priceVal = priceInp.value;
  addNewGame(imageVal, titleVal, descVal, priceVal);
});
