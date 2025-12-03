const basket = document.getElementById("basket");
const basketCount = document.getElementById("basketCount");

const basketItems = localStorage.getItem("basketItems")
  ? JSON.parse(localStorage.getItem("basketItems"))
  : [];

function renderBasketUi(items) {
  let str = "";
  for (let i = 0; i < items.length; i++) {
    str += ` <div class="basket-item">
                <img src="${items[i].image}" alt="Game Image" class="basket-img">
                <div class="basket-info">
                    <h3 class="basket-title">${items[i].title}</h3>
                    <p class="basket-desc">${items[i].description}</p>
                    <p class="basket-price">$${items[i].price}</p>
                </div>
                <div class="basket-actions">
                    <button onclick="removeGameFromBasket('${items[i].id}')" class="remove-btn">
                        <i class="fa-solid fa-trash"></i> Remove
                    </button>
                </div>
            </div>`;
  }
  basket.innerHTML = str;
  basketCount.innerHTML = basketItems.length;
}

renderBasketUi(basketItems);

function removeGameFromBasket(id) {
  const target = basketItems.find((x) => x.id == id);
  const indexOfTarget = basketItems.indexOf(target);
  basketItems.splice(indexOfTarget, 1);
  localStorage.setItem("basketItems", JSON.stringify(basketItems));
  basketCount.innerHTML = basketItems.length;
  renderBasketUi(basketItems);
}
