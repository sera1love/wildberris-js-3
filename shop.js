let catalog = document.querySelector("#catalog");
let counter = document.querySelector("#counter");
let categoryButtons = document.querySelectorAll(".category");
let sortButtons = document.querySelectorAll(".sort");
let navButtons = document.querySelectorAll(".nav-btn");

let notice = document.querySelector("#notice");
let details = document.querySelector("#details");
let cartBox = document.querySelector("#cart");
let positionsValue = document.querySelector("#positions");
let unitsValue = document.querySelector("#units");
let totalValue = document.querySelector("#total");
let headerUnits = document.querySelector("#headerUnits");
let headerTotal = document.querySelector("#headerTotal");
let searchInput = document.querySelector("#search");
let minInput = document.querySelector("#minPrice");
let maxInput = document.querySelector("#maxPrice");
let detailIdInput = document.querySelector("#detailId");
let cartIdInput = document.querySelector("#cartId");

let sectionCatalog = document.querySelector("#sectionCatalog");
let sectionCart = document.querySelector("#sectionCart");
let sectionAccount = document.querySelector("#sectionAccount");
let sectionHistory = document.querySelector("#sectionHistory");
let sectionCheckout = document.querySelector("#sectionCheckout");

let navCatalog = document.querySelector("#navCatalog");
let navCart = document.querySelector("#navCart");
let navAccount = document.querySelector("#navAccount");
let navHistory = document.querySelector("#navHistory");

let guestBox = document.querySelector("#guestBox");
let accountBox = document.querySelector("#accountBox");
let accountName = document.querySelector("#accountName");
let accountEmail = document.querySelector("#accountEmail");
let accountOrders = document.querySelector("#accountOrders");
let regNameInput = document.querySelector("#regName");
let regEmailInput = document.querySelector("#regEmail");
let regError = document.querySelector("#regError");
let loginEmailInput = document.querySelector("#loginEmail");
let loginError = document.querySelector("#loginError");
let historyList = document.querySelector("#historyList");

let checkoutSummary = document.querySelector("#checkoutSummary");
let checkoutTotal = document.querySelector("#checkoutTotal");
let recipientInput = document.querySelector("#recipient");
let addressInput = document.querySelector("#address");
let paySelect = document.querySelector("#payMethod");
let checkoutError = document.querySelector("#checkoutError");

let allBtn = document.querySelector("#all");
let electronicsBtn = document.querySelector("#electronics");
let clothesBtn = document.querySelector("#clothes");
let homeBtn = document.querySelector("#home");
let ascBtn = document.querySelector("#asc");
let descBtn = document.querySelector("#desc");

function seedProducts() {
  return [
    { id: 1, name: "Ноутбук", category: "Электроника", price: 85000 },
    { id: 2, name: "Футболка", category: "Одежда", price: 1500 },
    { id: 3, name: "Чайник", category: "Дом", price: 2800 },
    { id: 4, name: "Телефон", category: "Электроника", price: 35000 },
    { id: 5, name: "Куртка", category: "Одежда", price: 6200 },
    { id: 6, name: "Настольная лампа", category: "Дом", price: 3900 },
    { id: 7, name: "Наушники", category: "Электроника", price: 4500 },
    { id: 8, name: "Джинсы", category: "Одежда", price: 3200 },
    { id: 9, name: "Кружка", category: "Дом", price: 650 }
  ];
}

let products = seedProducts();

let selectedCategory = "Все товары";
let sortDirection = "";
let searchQuery = "";
let priceFrom = null;
let priceTo = null;
let selectedId = 0;
let cart = [];

let profile = null;
let orders = [];
let isLoggedIn = false;

function setNotice(text, type) {
  notice.textContent = text;
  notice.className = "notice " + type;
}

function setActive(buttons, button) {
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  if (button !== null) {
    button.classList.add("active");
  }
}

function findProduct(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}

function findCartItem(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].productId === id) {
      return cart[i];
    }
  }
  return null;
}

function filterByCategory() {
  let result = [];
  for (let i = 0; i < products.length; i++) {
    let product = products[i];
    if ((selectedCategory === "Все товары" || product.category === selectedCategory) &&
        (searchQuery === "" || product.name.toLowerCase().includes(searchQuery)) &&
        (priceFrom === null || product.price >= priceFrom) &&
        (priceTo === null || product.price <= priceTo)) {
      result.push(product);
    }
  }
  return result;
}

function sortByPrice(list) {
  let copy = [];
  for (let i = 0; i < list.length; i++) {
    copy.push(list[i]);
  }
  if (sortDirection === "asc") {
    copy.sort(function (a, b) { return a.price - b.price; });
  }
  if (sortDirection === "desc") {
    copy.sort(function (a, b) { return b.price - a.price; });
  }
  return copy;
}

function showInfo(list) {
  catalog.textContent = "";
  catalog.className = "";
  counter.textContent = "Всего товаров: " + list.length;
  if (list.length === 0) {
    catalog.textContent = "Товары не найдены";
    catalog.className = "empty";
    return;
  }
  for (let i = 0; i < list.length; i++) {
    let product = list[i];
    let card = document.createElement("div");
    card.className = "product";
    if (product.id === selectedId) {
      card.className = "product selected";
    }
    let name = document.createElement("span");
    name.className = "name";
    name.textContent = product.name;
    let category = document.createElement("span");
    category.className = "category-label";
    category.textContent = product.category;
    let price = document.createElement("span");
    price.className = "price";
    price.textContent = product.price.toLocaleString("ru-RU") + " ₽";
    let more = document.createElement("button");
    more.className = "more";
    more.textContent = "Подробнее";
    more.addEventListener("click", function () {
      selectProduct(product.id);
    });
    card.appendChild(name);
    card.appendChild(category);
    card.appendChild(price);
    card.appendChild(more);
    catalog.appendChild(card);
  }
}

function updateCatalog() {
  showInfo(sortByPrice(filterByCategory()));
}

function showDetails() {
  let product = findProduct(selectedId);
  if (product === null) {
    details.textContent = "Товар не выбран";
    return;
  }
  details.textContent = product.name + "\nID " + product.id + " | " + product.category + " | " + product.price.toLocaleString("ru-RU") + " ₽";
}

function selectProduct(id) {
  let product = findProduct(id);
  if (product === null) {
    selectedId = 0;
    detailIdInput.value = "";
    showDetails();
    updateCatalog();
    setNotice("Товар с ID " + id + " не найден. Выбор сброшен.", "error");
    return;
  }
  selectedId = product.id;
  detailIdInput.value = product.id;
  showDetails();
  updateCatalog();
  setNotice("Выбран товар: " + product.name + ".", "ok");
}

function addToCart() {
  let product = findProduct(selectedId);
  if (product === null) {
    setNotice("Сначала выберите товар: нажмите «Подробнее» или введите ID.", "error");
    return;
  }
  let item = findCartItem(product.id);
  if (item === null) {
    cart.push({ productId: product.id, quantity: 1 });
  } else {
    item.quantity += 1;
  }
  showCart();
  setNotice(product.name + " добавлен в корзину.", "ok");
}

function changeQty(id, step) {
  let item = findCartItem(id);
  if (item === null) {
    setNotice("Товара с ID " + id + " нет в корзине. Данные не изменились.", "error");
    return;
  }
  if (item.quantity === 1 && step === -1) {
    removeItem(id);
    return;
  }
  item.quantity += step;
  showCart();
  setNotice("Количество изменено.", "ok");
}

function removeItem(id) {
  let rest = [];
  let found = false;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].productId === id) {
      found = true;
    } else {
      rest.push(cart[i]);
    }
  }
  if (!found) {
    setNotice("Товара с ID " + id + " нет в корзине. Данные не изменились.", "error");
    return;
  }
  cart = rest;
  showCart();
  setNotice("Позиция удалена из корзины.", "ok");
}

function clearCart() {
  cart = [];
  showCart();
  setNotice("Корзина очищена. Каталог и фильтры не изменились.", "ok");
}

function showCart() {
  let text = "";
  let units = 0;
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    let product = findProduct(cart[i].productId);
    let quantity = cart[i].quantity;
    let sum = product.price * quantity;
    units += quantity;
    total += sum;
    text += "ID " + product.id + " | " + product.name + " | " + product.price.toLocaleString("ru-RU") + " ₽ × " + quantity + " = " + sum.toLocaleString("ru-RU") + " ₽\n";
  }
  if (cart.length === 0) {
    cartBox.textContent = "Корзина пуста";
  } else {
    cartBox.textContent = text;
  }
  positionsValue.textContent = cart.length;
  unitsValue.textContent = units;
  totalValue.textContent = total.toLocaleString("ru-RU") + " ₽";
  headerUnits.textContent = units + " шт.";
  headerTotal.textContent = total.toLocaleString("ru-RU") + " ₽";
  saveCart();
}

function readPrice(input) {
  let text = input.value.trim();
  if (text === "") {
    return null;
  }
  return Number(text);
}

function applyFilters() {
  let from = readPrice(minInput);
  let to = readPrice(maxInput);
  if (from !== null && (!Number.isFinite(from) || from < 0)) {
    setNotice("Цена «от» должна быть неотрицательным числом. Фильтр не применён.", "error");
    return;
  }
  if (to !== null && (!Number.isFinite(to) || to < 0)) {
    setNotice("Цена «до» должна быть неотрицательным числом. Фильтр не применён.", "error");
    return;
  }
  if (from !== null && to !== null && from > to) {
    setNotice("Минимальная цена больше максимальной. Фильтр не применён.", "error");
    return;
  }
  searchQuery = searchInput.value.trim().toLowerCase();
  priceFrom = from;
  priceTo = to;
  updateCatalog();
  setNotice("Фильтры применены. Найдено товаров: " + filterByCategory().length + ".", "ok");
}

function resetFilters() {
  searchInput.value = "";
  minInput.value = "";
  maxInput.value = "";
  searchQuery = "";
  priceFrom = null;
  priceTo = null;
  selectedCategory = "Все товары";
  sortDirection = "";
  setActive(categoryButtons, allBtn);
  setActive(sortButtons, null);
  updateCatalog();
  setNotice("Фильтры сброшены. Корзина сохранена.", "ok");
}

function cartAction(step) {
  let text = cartIdInput.value.trim();
  let id = Number(text);
  if (text === "" || !Number.isFinite(id)) {
    setNotice("Введите числовой ID позиции корзины.", "error");
    return;
  }
  if (step === 0) {
    removeItem(id);
  } else {
    changeQty(id, step);
  }
}

function saveCart() {
  try {
    localStorage.setItem("os_cart", JSON.stringify(cart));
  } catch (error) {
    setNotice("Не удалось сохранить корзину в браузере.", "error");
  }
}

function saveProfile() {
  try {
    localStorage.setItem("os_profile", JSON.stringify(profile));
    return true;
  } catch (error) {
    setNotice("Не удалось сохранить профиль в браузере.", "error");
    return false;
  }
}

function saveOrders() {
  try {
    localStorage.setItem("os_orders", JSON.stringify(orders));
    return true;
  } catch (error) {
    setNotice("Не удалось сохранить историю заказов.", "error");
    return false;
  }
}

function loadCart() {
  let text = localStorage.getItem("os_cart");
  if (text === null) {
    cart = [];
    return;
  }
  try {
    let data = JSON.parse(text);
    let restored = [];
    for (let i = 0; i < data.length; i++) {
      let product = findProduct(data[i].productId);
      let quantity = data[i].quantity;
      if (product !== null && Number.isFinite(quantity) && quantity > 0 && quantity % 1 === 0) {
        restored.push({ productId: product.id, quantity: quantity });
      }
    }
    cart = restored;
  } catch (error) {
    cart = [];
    setNotice("Сохранённая корзина повреждена, начинаем с пустой.", "error");
  }
}

function loadProfile() {
  let text = localStorage.getItem("os_profile");
  if (text === null) {
    profile = null;
    return;
  }
  try {
    let data = JSON.parse(text);
    if (data && data.email) {
      profile = { name: data.name, email: data.email };
    }
  } catch (error) {
    profile = null;
    setNotice("Сохранённый профиль повреждён. Зарегистрируйтесь заново.", "error");
  }
}

function loadOrders() {
  let text = localStorage.getItem("os_orders");
  if (text === null) {
    orders = [];
    return;
  }
  try {
    let data = JSON.parse(text);
    let restored = [];
    for (let i = 0; i < data.length; i++) {
      restored.push(data[i]);
    }
    orders = restored;
  } catch (error) {
    orders = [];
    setNotice("Сохранённая история повреждена и не загружена.", "error");
  }
}

function showSection(name) {
  sectionCatalog.className = "section hidden";
  sectionCart.className = "section hidden";
  sectionAccount.className = "section hidden";
  sectionHistory.className = "section hidden";
  sectionCheckout.className = "section hidden";
  if (name === "catalog") {
    sectionCatalog.className = "section";
    setActive(navButtons, navCatalog);
  }
  if (name === "cart") {
    sectionCart.className = "section";
    setActive(navButtons, navCart);
  }
  if (name === "account") {
    sectionAccount.className = "section";
    setActive(navButtons, navAccount);
  }
  if (name === "history") {
    sectionHistory.className = "section";
    setActive(navButtons, navHistory);
  }
  if (name === "checkout") {
    sectionCheckout.className = "section";
    setActive(navButtons, navCart);
  }
}

function countMyOrders() {
  let count = 0;
  if (profile === null) {
    return count;
  }
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].userEmail === profile.email) {
      count += 1;
    }
  }
  return count;
}

function showAccount() {
  if (isLoggedIn && profile !== null) {
    guestBox.className = "guest hidden";
    accountBox.className = "panel";
    accountName.textContent = profile.name;
    accountEmail.textContent = profile.email;
    let count = countMyOrders();
    if (count === 0) {
      accountOrders.textContent = "У вас пока нет заказов";
    } else {
      accountOrders.textContent = "Оформлено заказов: " + count;
    }
    return;
  }
  accountBox.className = "panel hidden";
  guestBox.className = "guest";
}

function showHistory() {
  historyList.textContent = "";
  if (!isLoggedIn || profile === null) {
    historyList.textContent = "История доступна после учебного входа.";
    return;
  }
  let mine = [];
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].userEmail === profile.email) {
      mine.push(orders[i]);
    }
  }
  if (mine.length === 0) {
    historyList.textContent = "У вас пока нет заказов.";
    return;
  }
  mine.sort(function (a, b) { return b.id - a.id; });
  for (let i = 0; i < mine.length; i++) {
    let order = mine[i];
    let card = document.createElement("div");
    card.className = "order";

    let head = document.createElement("div");
    head.className = "order-head";
    let number = document.createElement("span");
    number.className = "order-number";
    number.textContent = "Заказ №" + order.id;
    let date = document.createElement("span");
    date.className = "order-date";
    date.textContent = order.createdAt;
    head.appendChild(number);
    head.appendChild(date);

    let items = document.createElement("div");
    items.className = "order-items";
    let text = "";
    for (let j = 0; j < order.items.length; j++) {
      let item = order.items[j];
      text += item.name + " × " + item.quantity + " = " + (item.price * item.quantity).toLocaleString("ru-RU") + " ₽\n";
    }
    items.textContent = text;

    let foot = document.createElement("div");
    foot.className = "order-foot";
    let sum = document.createElement("span");
    sum.className = "order-total";
    sum.textContent = order.total.toLocaleString("ru-RU") + " ₽";
    let tags = document.createElement("div");
    tags.className = "order-tags";
    let pay = document.createElement("span");
    pay.className = "badge pay";
    pay.textContent = order.paymentMethod;
    let status = document.createElement("span");
    status.className = "badge status";
    status.textContent = order.status;
    tags.appendChild(pay);
    tags.appendChild(status);
    foot.appendChild(sum);
    foot.appendChild(tags);

    card.appendChild(head);
    card.appendChild(items);
    card.appendChild(foot);
    historyList.appendChild(card);
  }
}

function registerProfile(event) {
  event.preventDefault();
  let name = regNameInput.value.trim();
  let email = regEmailInput.value.trim().toLowerCase();
  if (name.length < 2) {
    regError.textContent = "Имя должно содержать не менее двух символов.";
    return;
  }
  if (email === "" || !regEmailInput.checkValidity()) {
    regError.textContent = "Введите корректный email, например student@example.com.";
    return;
  }
  if (profile !== null) {
    regError.textContent = "Профиль уже создан. Войдите по email " + profile.email + ".";
    return;
  }
  profile = { name: name, email: email };
  if (!saveProfile()) {
    profile = null;
    return;
  }
  regError.textContent = "";
  regNameInput.value = "";
  regEmailInput.value = "";
  isLoggedIn = true;
  showAccount();
  showHistory();
  showSection("account");
  setNotice("Учебный профиль создан. Вход выполнен.", "ok");
}

function loginProfile(event) {
  event.preventDefault();
  let email = loginEmailInput.value.trim().toLowerCase();
  if (email === "" || !loginEmailInput.checkValidity()) {
    loginError.textContent = "Введите корректный email.";
    return;
  }
  if (profile === null || profile.email !== email) {
    loginError.textContent = "Профиль не найден";
    return;
  }
  loginError.textContent = "";
  loginEmailInput.value = "";
  isLoggedIn = true;
  showAccount();
  showHistory();
  showSection("account");
  setNotice("Учебный вход выполнен: " + profile.name + ".", "ok");
}

function logout() {
  isLoggedIn = false;
  showAccount();
  showHistory();
  showSection("account");
  setNotice("Вы вышли. Каталог и корзина доступны без входа.", "ok");
}

function showCheckoutSummary() {
  let text = "";
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    let product = findProduct(cart[i].productId);
    let quantity = cart[i].quantity;
    let sum = product.price * quantity;
    total += sum;
    text += "ID " + product.id + " | " + product.name + " | " + product.price.toLocaleString("ru-RU") + " ₽ × " + quantity + " = " + sum.toLocaleString("ru-RU") + " ₽\n";
  }
  checkoutSummary.textContent = text;
  checkoutTotal.textContent = total.toLocaleString("ru-RU") + " ₽";
}

function openCheckout() {
  if (cart.length === 0) {
    setNotice("Добавьте товары в корзину.", "error");
    showSection("cart");
    return;
  }
  if (!isLoggedIn || profile === null) {
    setNotice("Выполните учебный вход, чтобы оформить заказ. Корзина сохранена.", "error");
    showSection("account");
    return;
  }
  recipientInput.value = profile.name;
  addressInput.value = "";
  paySelect.value = "";
  checkoutError.textContent = "";
  showCheckoutSummary();
  showSection("checkout");
  setNotice("Проверьте состав заказа и заполните поля.", "ok");
}

function nextOrderId() {
  let max = 0;
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].id > max) {
      max = orders[i].id;
    }
  }
  return max + 1;
}

function confirmOrder(event) {
  event.preventDefault();
  if (!isLoggedIn || profile === null) {
    checkoutError.textContent = "Сначала выполните учебный вход.";
    return;
  }
  if (cart.length === 0) {
    checkoutError.textContent = "Корзина пуста, заказ не создан.";
    return;
  }
  let recipient = recipientInput.value.trim();
  let address = addressInput.value.trim();
  let payment = paySelect.value;
  if (recipient.length < 2) {
    checkoutError.textContent = "Имя получателя: минимум 2 символа.";
    return;
  }
  if (address.length < 5) {
    checkoutError.textContent = "Адрес доставки: минимум 5 символов.";
    return;
  }
  if (payment !== "Debit" && payment !== "Credit") {
    checkoutError.textContent = "Выберите способ оплаты: Debit или Credit.";
    return;
  }
  let items = [];
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    let product = findProduct(cart[i].productId);
    let quantity = cart[i].quantity;
    if (product === null) {
      checkoutError.textContent = "В корзине есть товар, которого нет в каталоге.";
      return;
    }
    if (!Number.isFinite(quantity) || quantity <= 0 || quantity % 1 !== 0) {
      checkoutError.textContent = "Количество должно быть целым положительным числом.";
      return;
    }
    items.push({ productId: product.id, name: product.name, price: product.price, quantity: quantity });
    total += product.price * quantity;
  }
  let order = {
    id: nextOrderId(),
    createdAt: new Date().toISOString(),
    userEmail: profile.email,
    items: items,
    total: total,
    paymentMethod: payment,
    status: "DEMO_CREATED"
  };
  let previous = orders;
  let updated = [];
  for (let i = 0; i < orders.length; i++) {
    updated.push(orders[i]);
  }
  updated.push(order);
  orders = updated;
  if (!saveOrders()) {
    orders = previous;
    checkoutError.textContent = "История не сохранена. Заказ не создан, корзина не очищена.";
    return;
  }
  cart = [];
  showCart();
  checkoutError.textContent = "";
  recipientInput.value = "";
  addressInput.value = "";
  paySelect.value = "";
  showAccount();
  showHistory();
  showSection("history");
  setNotice("Заказ №" + order.id + " на " + order.total.toLocaleString("ru-RU") + " ₽. Учебный заказ создан. Оплата не выполнялась.", "ok");
}

allBtn.addEventListener("click", function () {
  selectedCategory = "Все товары";
  setActive(categoryButtons, allBtn);
  updateCatalog();
});

electronicsBtn.addEventListener("click", function () {
  selectedCategory = "Электроника";
  setActive(categoryButtons, electronicsBtn);
  updateCatalog();
});

clothesBtn.addEventListener("click", function () {
  selectedCategory = "Одежда";
  setActive(categoryButtons, clothesBtn);
  updateCatalog();
});

homeBtn.addEventListener("click", function () {
  selectedCategory = "Дом";
  setActive(categoryButtons, homeBtn);
  updateCatalog();
});

ascBtn.addEventListener("click", function () {
  sortDirection = "asc";
  setActive(sortButtons, ascBtn);
  updateCatalog();
});

descBtn.addEventListener("click", function () {
  sortDirection = "desc";
  setActive(sortButtons, descBtn);
  updateCatalog();
});

document.querySelector("#apply").addEventListener("click", applyFilters);
document.querySelector("#reset").addEventListener("click", resetFilters);
document.querySelector("#addBtn").addEventListener("click", addToCart);
document.querySelector("#clearBtn").addEventListener("click", clearCart);
document.querySelector("#cartPlus").addEventListener("click", function () { cartAction(1); });
document.querySelector("#cartMinus").addEventListener("click", function () { cartAction(-1); });
document.querySelector("#cartRemove").addEventListener("click", function () { cartAction(0); });
document.querySelector("#checkoutBtn").addEventListener("click", openCheckout);
document.querySelector("#backToCart").addEventListener("click", function () { showSection("cart"); });
document.querySelector("#logoutBtn").addEventListener("click", logout);
document.querySelector("#toHistoryBtn").addEventListener("click", function () { showSection("history"); });

document.querySelector("#detailBtn").addEventListener("click", function () {
  let text = detailIdInput.value.trim();
  let id = Number(text);
  if (text === "" || !Number.isFinite(id)) {
    setNotice("Введите числовой ID товара.", "error");
    return;
  }
  selectProduct(id);
});

navCatalog.addEventListener("click", function () { showSection("catalog"); });
navCart.addEventListener("click", function () { showSection("cart"); });
navAccount.addEventListener("click", function () { showSection("account"); });
navHistory.addEventListener("click", function () { showSection("history"); });

document.querySelector("#regForm").addEventListener("submit", registerProfile);
document.querySelector("#loginForm").addEventListener("submit", loginProfile);
document.querySelector("#checkoutForm").addEventListener("submit", confirmOrder);

loadProfile();
loadOrders();
loadCart();
updateCatalog();
showDetails();
showCart();
showAccount();
showHistory();
showSection("catalog");
