// Shafran Premium - Shopping Cart JavaScript

let cart = [];
let total = 0;

// Show/hide sections
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Add item to cart
function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  showNotification(name + ' u shtua në shportë!');
  updateCart();
}

// Update cart display
function updateCart() {
  const list = document.getElementById('cartList');
  list.innerHTML = '';

  if (cart.length === 0) {
    list.innerHTML = '<li style="text-align: center; color: #666;">Shporta është bosh</li>';
  } else {
    cart.forEach((item, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${item.name}</span>
        <span>
          <strong>${item.price}€</strong>
          <button onclick="removeFromCart(${index})" style="margin-left: 10px; background: #ff4444; padding: 5px 10px; border-radius: 5px; font-size: 0.9rem;">Hiq</button>
        </span>
      `;
      list.appendChild(li);
    });
  }

  document.getElementById('total').innerText = 'Totali: ' + total + '€';
}

// Remove item from cart
function removeFromCart(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

// Submit order
function order() {
  if (cart.length === 0) {
    showNotification('Shporta është bosh!', 'error');
    return;
  }

  const emri = document.getElementById('emri').value.trim();
  const telefon = document.getElementById('telefon').value.trim();
  const adresa = document.getElementById('adresa').value.trim();

  if (!emri || !telefon || !adresa) {
    showNotification('Ju lutem plotësoni të gjitha fushat!', 'error');
    return;
  }

  // Here you would typically send the order to a backend
  const orderDetails = {
    customer: { emri, telefon, adresa },
    items: cart,
    total: total,
    date: new Date().toISOString()
  };

  console.log('Order submitted:', orderDetails);

  showNotification('Porosia u dërgua me sukses! Do ju kontaktojmë së shpejti.', 'success');

  // Clear cart and form
  cart = [];
  total = 0;
  updateCart();
  document.getElementById('emri').value = '';
  document.getElementById('telefon').value = '';
  document.getElementById('adresa').value = '';
}

// Show notification
function showNotification(message, type = 'success') {
  // Remove existing notification
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  // Create notification element
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 25px;
    border-radius: 10px;
    color: white;
    font-weight: bold;
    z-index: 1000;
    animation: slideIn 0.3s ease;
    box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    background: ${type === 'error' ? '#ff4444' : type === 'success' ? '#44aa44' : '#8b0000'};
  `;
  notification.textContent = message;

  // Add animation styles
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);

  document.body.appendChild(notification);

  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Initialize cart display on page load
document.addEventListener('DOMContentLoaded', () => {
  updateCart();
});
