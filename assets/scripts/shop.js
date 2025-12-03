const cardList = document.getElementById("cardList");
const basketCount = document.getElementById("basketCount");

const basketItems = localStorage.getItem("basketItems")
  ? JSON.parse(localStorage.getItem("basketItems"))
  : [];

basketCount.innerHTML = basketItems.length;

const wishlistItems = localStorage.getItem("wishlistItems")
  ? JSON.parse(localStorage.getItem("wishlistItems"))
  : [];

axios.get("http://localhost:3000/games").then((res) => {
  renderShopUi(res.data);
});

function renderShopUi(items) {
  let str = "";
  for (let i = 0; i < items.length; i++) {
    str += ` 
  <div class="game-card">
    <img src="${items[i].image}" alt="Game Image">

    <div class="card-body">
        <h3 class="card-title">${items[i].title}</h3>
        <p class="card-desc">${items[i].description}</p>
        <div class="price">$${items[i].price}</div>
    </div>

    <div class="card-actions">
        <a href="detail.html?id=${items[i].id}" class="detail-btn">Go Detail</a>

        <div class="icons">
           <button class="${
             checkWishlistItem(items[i].id) ? "wishlistItem" : ""
           }" onclick="addToWishlist('${items[i].id}')"> 
            <i class="fa-regular fa-heart"></i>
           </button>
           <button onclick="removeGame('${items[i].id}')"> 
            <i class="fa-solid fa-trash"></i>
           </button>
            
        </div>
    </div>
    </div>
    `;
  }
  cardList.innerHTML = str;
}

function addToWishlist(id) {
  const wishlistItem = wishlistItems.find((x) => x.id == id);
  if (!wishlistItem) {
    axios.get(`http://localhost:3000/games/${id}`).then((res) => {
      wishlistItems.push(res.data);
      localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
    });
  } else {
    alert("Wishlist-də item artıq mövcuddur !");
    axios.get(`http://localhost:3000/games/${id}`).then((res) => {
      wishlistItems.pop(res.data);
      localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
    });
  }
}

function checkWishlistItem(id) {
  const wishlistItem = wishlistItems.find((x) => x.id == id);
  if (wishlistItem) {
    return true;
  }
  return false;
}

function removeGame(id) {
  axios.delete(`http://localhost:3000/games/${id}`).then((res) => {
    wishlistItems.pop(res.data);
    basketItems.pop(res.data)
    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
    localStorage.setItem("basketItems", JSON.stringify(basketItems));
  });
}
