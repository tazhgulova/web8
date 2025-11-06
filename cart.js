// ===== EQUITACK CART SYSTEM (jQuery version) =====

$(document).ready(function () {
  // ----- ADD TO CART -----
  $('.add-to-cart').on('click', function () {
    const name = $(this).data('name');
    const price = parseInt($(this).data('price'));
    const img = $(this).data('img');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name, price, img, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} added to cart!`);
  });

  // ----- RENDER CART PAGE -----
  function renderCart() {
    const cartTable = $('#cart-table tbody');
    const subtotalElement = $('#subtotal');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cartTable.length === 0) return; // not on cart page

    cartTable.empty();
    let subtotal = 0;

    cart.forEach((item, index) => {
      const total = item.price * item.quantity;
      subtotal += total;

      const row = `
        <tr>
          <td class="d-flex align-items-center">
            <img src="${item.img}" alt="${item.name}" style="width: 70px; height: 70px; object-fit: cover; border-radius: 10px; margin-right: 10px;">
            <span class="fw-semibold">${item.name}</span>
          </td>
          <td>${item.price.toLocaleString()} ₸</td>
          <td>
            <input type="number" min="1" value="${item.quantity}" class="form-control quantity" data-index="${index}" style="width: 70px;">
          </td>
          <td>${total.toLocaleString()} ₸</td>
          <td>
            <button class="btn btn-outline-danger btn-sm remove-item" data-index="${index}">×</button>
          </td>
        </tr>
      `;
      cartTable.append(row);
    });

    subtotalElement.text(`Subtotal: ${subtotal.toLocaleString()} ₸`);

    // ----- REMOVE ITEM -----
    $('.remove-item').on('click', function () {
      const index = $(this).data('index');
      cart.splice(index, 1);
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
    });

    // ----- UPDATE QUANTITY -----
    $('.quantity').on('change', function () {
      const index = $(this).data('index');
      const newQty = parseInt($(this).val());
      if (newQty > 0) {
        cart[index].quantity = newQty;
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
      }
    });
  }

  // ----- RENDER CHECKOUT SUMMARY -----
  function renderCheckoutSummary() {
    const list = $('#order-summary-list');
    const totalElement = $('#order-summary-total');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (list.length === 0) return; // not on checkout page

    list.empty();
    let total = 0;

    cart.forEach(item => {
      const sum = item.price * item.quantity;
      total += sum;

      const li = `
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <span>${item.name} × ${item.quantity}</span>
          <span>${sum.toLocaleString()} ₸</span>
        </li>
      `;
      list.append(li);
    });

    totalElement.text(`${total.toLocaleString()} ₸`);
  }

  // ----- INITIALIZE -----
  if ($('#cart-table').length > 0) {
    renderCart();
  }

  if ($('#order-summary-list').length > 0) {
    renderCheckoutSummary();
  }
});
