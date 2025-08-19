let cart = [];
let cartTotal = 0;

function addToCart(itemName, price) {
    const existingItem = cart.find(item => item.name === itemName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: itemName,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Ajouté ! ✓';
    button.style.background = 'linear-gradient(45deg, #2ecc71, #27ae60)';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = 'linear-gradient(45deg, #ff4757, #ff6b6b)';
    }, 1000);
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotalElement = document.getElementById('cartTotal');
    
    cartItems.innerHTML = '';
    cartTotal = 0;
    let totalItems = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        cartTotal += itemTotal;
        totalItems += item.quantity;
        
        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.quantity} x ${item.price.toLocaleString()} FCFA</small>
                </div>
                <div>
                    <button onclick="removeFromCart(${index})" style="background: #ff4757; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">×</button>
                </div>
            </div>
        `;
    });
    
    cartCount.textContent = totalItems;
    cartTotalElement.textContent = `Total: ${cartTotal.toLocaleString()} FCFA`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
}

function toggleCart() {
    const cartSection = document.getElementById('cartSection');
    cartSection.classList.toggle('open');
}

function checkout() {
    if (cart.length === 0) {
        alert('Votre panier est vide !');
        return;
    }
    
    let message = "🎉 *Nouvelle Commande - Chez ENOCK* 🎉\n\n";
    message += "📋 *Détails de la commande:*\n";
    
    cart.forEach(item => {
        message += `• ${item.name} x${item.quantity} - ${(item.price * item.quantity).toLocaleString()} FCFA\n`;
    });
    
    message += `\n💰 *Total: ${cartTotal.toLocaleString()} FCFA*\n\n`;
    message += "📞 Merci de me confirmer la commande !\n";
    message += "⏰ Temps de préparation: 30-45 minutes";
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/+22675778278?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.menu-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'all 0.6s ease';
    observer.observe(item);
});