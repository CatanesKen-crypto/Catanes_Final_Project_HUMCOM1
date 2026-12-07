
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("brewCart")) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("brewCart", JSON.stringify(cart));
}

function addToCart(name, price) {
  const cart = getCart();
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      name,
      price: Number(price),
      quantity: 1
    });
  }

  saveCart(cart);
  alert(name + " added to your cart!");
}

function money(value) {
  return "₱" + Number(value).toFixed(2);
}

function renderCart(targetId, totalId) {
  const target = document.getElementById(targetId);

  if (!target) return;

  const cart = getCart();

  if (!cart.length) {
    target.innerHTML = '<p class="empty">Your cart is empty. Visit the menu to add drinks.</p>';
  } else {
    target.innerHTML = cart.map((item, index) =>
      `<div class="cart-row">
        <div>
          <h3>${item.name}</h3>
          <p>${money(item.price)} each</p>
        </div>

        <div class="quantity">
          <button type="button" onclick="changeQty(${index}, -1)">−</button>
          <strong>${item.quantity}</strong>
          <button type="button" onclick="changeQty(${index}, 1)">+</button>
          <button type="button" class="remove" onclick="removeItem(${index})">Remove</button>
        </div>

        <strong>${money(item.price * item.quantity)}</strong>
      </div>`
    ).join("");
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalElement = document.getElementById(totalId);

  if (totalElement) {
    totalElement.textContent = money(total);
  }
}

function changeQty(index, amount) {
  const cart = getCart();

  if (!cart[index]) return;

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart(cart);
  renderCart("cart-items", "cart-total");
}

function removeItem(index) {
  const cart = getCart();

  cart.splice(index, 1);
  saveCart(cart);

  renderCart("cart-items", "cart-total");
}
