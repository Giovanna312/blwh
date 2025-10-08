// Dados dos produtos
const products = [
    {
        id: 1,
        name: "caixa que o imbecil do Satoru Gojo ficou preso",
        price: 145.99,
        image: "image/caixa gojo.jpg"
    },
    {
        id: 2,
        name: "Mangas (o preço é referente a uma unidade)",
        price: 25.00,
        image: "image/manga.jpg"
    },
    {
        id: 3,
        name: "pelúcia do sukuna polvo do humor muito fofo bb  ",
        price: 67.98,
        image: "image/sukuna bb.jpg"
    },
    {
        id: 4,
        name: "Labubu de jujutsu kaisen (feito pra queimar, coisa feia)",
        price: 150.87,
        image: "image/labubu.jpg"
    },
    {
        id: 5,
        name: "Itadori que comeu todos os dedos do sukuna, bixo redondo gordo",
        price: 59.99,
        image: "image/itadori.jpg"
    },
    {
        id: 6,
        name: "Action figure do sukuna muito fofo lindo, cujo a morte foi roteiro",
        price: 99.99,
        image: "image/sukuna.jpg"
    },
    {
        id: 7,
        name: "Funko pop do ''zoro'' (esse personagem é de jujutsu?? tava perdido aqui nas coisas.)",
        price: 108.90,
        image: "image/zoro.jpg"
    },
    {
        id: 8,
        name: "pelúcia do melhor de jujutsu, do mais fofo bonito bb e bom coração",
        price: 78.54,
        image: "image/sukunaa.jpg"
    },
    {
        id: 9,
        name: "bolsa fofinha do maioral, apenas para levar as melhores coisas",
        price: 99.99,
        image: "image/bolsa.jpg"
    },
    {
        id: 10,
        name: "pelúcia desses boboes mortos (mentira o roteiro não deixou//o preço é pela unidade)",
        price: 87.98,
        image: "image/jj.jpg"
    },
    {
        id: 11,
        name: "Jujutsu catsen (KKKKKKKKKKKKKKKKK que piada maravilhosa, fui eu que criei)",
        price: 100.00,
        image: "image/jujutsu catsen.jpg"
    },

];

// Estado do carrinho
let cart = [];

// Elementos DOM
const productsGrid = document.getElementById('products-grid');
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');

// Inicializar a página
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCart();
});

// Renderizar produtos
function renderProducts() {
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">R$ ${product.price.toFixed(2)}</p>
                <button class="add-to-cart" data-id="${product.id}">Adicionar ao Carrinho</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });

    // Adicionar event listeners aos botões
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Adicionar produto ao carrinho
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    // Verificar se o produto já está no carrinho
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`${product.name} adicionado ao carrinho!`);
}

// Remover produto do carrinho
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Atualizar carrinho
function updateCart() {
    // Atualizar contador
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Atualizar lista de itens
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Seu carrinho está vazio</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">R$ ${item.price.toFixed(2)} x ${item.quantity}</p>
                <button class="cart-item-remove" data-id="${item.id}">Remover</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // Atualizar total
    cartTotal.textContent = total.toFixed(2);
    
    // Adicionar event listeners aos botões de remover
    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Mostrar notificação
function showNotification(message) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #2A1B3D;
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1001;
        transition: transform 0.3s, opacity 0.3s;
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateY(20px)';
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Abrir/fechar carrinho
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

  // 1. Selecionar o elemento pelo ID
  var campoCep = document.getElementById('cep');
  // 2. Adicionar o event listener para o evento 'blur'(executado quando é retirado o mouse)
  campoCep.addEventListener('blur', function () {
      let valorCep = campoCep.value; // pegar o valor do campoCep
      fetch("https://viacep.com.br/ws/" + valorCep + "/json/")
          .then(response => response.json())
          .then(data => {
              console.log(data);
              document.getElementById('localidade').value = data.localidade || '';
              document.getElementById('estado').value = data.estado ||'';
              document.getElementById('bairro').value = data.bairro ||'';
              document.getElementById('logradouro').value = data.logradouro ||'';
              mudaBorda(0)
          })
          .catch(error => mudaBorda(1));
  });
  function mudaBorda(cor) {
      if (cor == 1) {
          campoCep.style.border = '4px solid red';
      } else {
          campoCep.style.border = '4px solid green';
      }
  };


// Redirecionar ao clicar no botão Confirmar
document.getElementById('confirmarbotao').addEventListener('click', function(event) {
event.preventDefault(); // impede o envio do formulário
alert("Cadastro realizado com sucesso!"); // opcional
window.location.href = "index.html"; // redireciona para a página inicial
});