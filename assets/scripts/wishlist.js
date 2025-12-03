const wishlist = document.getElementById("wishlist");

const wishlistItems = localStorage.getItem("wishlistItems")
  ? JSON.parse(localStorage.getItem("wishlistItems"))
  : [];

const basketItems = localStorage.getItem("basketItems")
  ? JSON.parse(localStorage.getItem("basketItems"))
  : [];

function renderWishlistUi(items) {
  let str = "";
  for (let i = 0; i < items.length; i++) {
    str += ` <div class="wishlist-item">
                <img src="${items[i].image}" alt="Game Image" class="wishlist-img">
                <div class="wishlist-info">
                    <h3 class="wishlist-title">${items[i].title}</h3>
                    <p class="wishlist-desc">${items[i].description}</p>
                    <p class="wishlist-price">$${items[i].price}</p>
                </div>
                <div class="wishlist-actions">
                    <button onclick="removeGameFromWishlist('${items[i].id}')" class="remove-btn">
                        <i class="fa-solid fa-trash"></i> Remove
                    </button>
                    <button onclick="addToBasket('${items[i].id}')" class="buy-btn">
                        <i class="fa-solid fa-cart-shopping"></i> Buy Now
                    </button>
                </div>
            </div>`;
  }
  wishlist.innerHTML = str;
}

renderWishlistUi(wishlistItems);

function removeGameFromWishlist(id) {
  const target = wishlistItems.find((x) => x.id == id);
  const indexOfTarget = wishlistItems.indexOf(target);
  wishlistItems.splice(indexOfTarget, 1);
  localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
  renderWishlistUi(wishlistItems);
}

function addToBasket(id) {
  const basketItem = basketItems.find((x) => x.id == id);
  if (!basketItem) {
    axios.get(`http://localhost:3000/games/${id}`).then((res) => {
      basketItems.push(res.data);
      localStorage.setItem("basketItems", JSON.stringify(basketItems));
    });
    removeGameFromWishlist(id);
    renderWishlistUi(wishlistItems);
  } else {
    alert("Basket-də item artıq mövcuddur !");
  }
}
