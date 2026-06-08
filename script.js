
var swiper1 = new Swiper(".mySwiper-1", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  }
});

var swiper2 = new Swiper("#swiper1", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
  navigation: {
    nextEl: "#swiper1 ~ .swiper-button-next",
    prevEl: "#swiper1 ~ .swiper-button-prev",
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    520: { slidesPerView: 2 },
    950: { slidesPerView: 3 }
  }
});

var swiper3 = new Swiper("#swiper2", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
  navigation: {
    nextEl: "#swiper2 ~ .swiper-button-next",
    prevEl: "#swiper2 ~ .swiper-button-prev",
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    520: { slidesPerView: 2 },
    950: { slidesPerView: 3 }
  }
});

var swiper4 = new Swiper("#swiper3", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
  navigation: {
    nextEl: "#swiper3 ~ .swiper-button-next",
    prevEl: "#swiper3 ~ .swiper-button-prev",
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    520: { slidesPerView: 2 },
    950: { slidesPerView: 3 }
  }
});

let tabInputs = document.querySelectorAll(".tabInput");
tabInputs.forEach(function(input) {
  input.addEventListener('change', function() {
    let id = input.value; 
    let thisSwiper = document.getElementById('swiper' + id);
    if(thisSwiper && thisSwiper.swiper) {
       thisSwiper.swiper.update();
    }
  });
});


let carrito = [];


function toggleCarrito() {
    const panel = document.getElementById('shopping-cart-panel');
    panel.classList.toggle('active');
}


function agregarAlCarrito(nombre, precio) {
    const itemExistente = carrito.find(item => item.nombre === nombre);
    
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    
    actualizarInterfazCarrito();
    
    
    const panel = document.getElementById('shopping-cart-panel');
    if(!panel.classList.contains('active')) {
        panel.classList.add('active');
    }
}

// Quitar un bloque de productos del carrito
function eliminarDelCarrito(nombre) {
    carrito = carrito.filter(item => item.nombre !== nombre);
    actualizarInterfazCarrito();
}


function actualizarInterfazCarrito() {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total-price');
    const badgeEl = document.getElementById('cart-count-badge');
    
    container.innerHTML = '';
    
    if (carrito.length === 0) {
        container.innerHTML = '<p class="empty-message">Tu carrito está vacío.</p>';
        totalEl.innerText = '$0.00';
        badgeEl.innerText = '0';
        return;
    }
    
    let totalGeneral = 0;
    let totalItems = 0;
    
    carrito.forEach(item => {
        const itemCost = item.precio * item.cantidad;
        totalGeneral += itemCost;
        totalItems += item.cantidad;
        
        const cartItemHTML = `
            <div class="cart-item">
                <div class="cart-item-details">
                    <h5>${item.nombre} (x${item.cantidad})</h5>
                    <p>$${itemCost.toFixed(2)}</p>
                </div>
                <button class="remove-item-btn" onclick="eliminarDelCarrito('${item.nombre}')">Quitar</button>
            </div>
        `;
        container.innerHTML += cartItemHTML;
    });
    
    totalEl.innerText = `$${totalGeneral.toFixed(2)}`;
    badgeEl.innerText = totalItems;
}


function procesarCompra() {
    if (carrito.length === 0) {
        alert("Tu carrito de compras está vacío actualmente.");
        return;
    }
    alert("¡Tu orden ha sido procesada con éxito! Estamos preparando tu comida.");
    carrito = [];
    actualizarInterfazCarrito();
    toggleCarrito();
}