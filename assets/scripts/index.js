const basketCount = document.getElementById("basketCount");

const basketItems = localStorage.getItem("basketItems")
  ? JSON.parse(localStorage.getItem("basketItems"))
  : [];

basketCount.innerHTML = basketItems.length;