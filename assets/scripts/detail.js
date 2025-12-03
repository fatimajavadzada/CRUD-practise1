const detailWrapper = document.getElementById("detailWrapper");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
axios.get(`http://localhost:3000/games/${id}`).then((res) => {
  renderDetailUi(res.data);
});

const basketItems = localStorage.getItem("basketItems")
  ? JSON.parse(localStorage.getItem("basketItems"))
  : [];

function renderDetailUi(item) {
  let str = "";
  str += `
    <div class="detail-left">
        <img src="${item.image}" alt="Game Image" class="game-img">
    </div>
    <div class="detail-right">
        <h2 class="game-title">${item.title}</h2>
        <p class="game-desc">
           ${item.description}
        </p>
        <p class="game-price">Price: $${item.price}</p>
        <button onclick="addToBasket('${item.id}')" class="buy-btn">Buy Now</button>
    </div>`;
  detailWrapper.innerHTML = str;
}

function addToBasket(id) {
  const basketItem = basketItems.find((x) => x.id == id);
  if (!basketItem) {
    axios.get(`http://localhost:3000/games/${id}`).then((res) => {
      basketItems.push(res.data);
      localStorage.setItem("basketItems", JSON.stringify(basketItems));
    });
  } else {
    alert("Basket-də item artıq mövcuddur !");
  }
}
