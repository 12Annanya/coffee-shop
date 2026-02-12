// 1. SELECTING CORE ELEMENTS
const menuToggle = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('#nav-links');
const navbar = document.querySelector('#navbar');

// 2. MOBILE MENU TOGGLE LOGIC
// Opens and closes the sidebar on mobile devices
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animate the hamburger bars into an 'X'
    const bars = document.querySelectorAll('.bar');
    menuToggle.classList.toggle('is-open');
    
    if (menuToggle.classList.contains('is-open')) {
        bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    }
});

// 3. NAVBAR SCROLL ANIMATION (PILL TO FULL BAR)
// Detects scrolling to transform the navbar from a floating pill to a solid header
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        // Manual style overrides for extra smoothness
        navbar.style.width = '100%';
        navbar.style.top = '0';
        navbar.style.borderRadius = '0';
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.padding = '12px 5%';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.width = '90%';
        navbar.style.top = '25px';
        navbar.style.borderRadius = '60px';
        navbar.style.background = 'rgba(255, 255, 255, 0.8)';
        navbar.style.padding = '15px 40px';
    }
});

// 4. INTERACTIVE MENU ACCORDION LOGIC
// 1. MENU ACCORDION LOGIC
function toggleMenu(id) {
    const content = document.getElementById(id);
    const icon = document.getElementById('icon-' + id);
    
    // Toggle the 'open' class
    if (content.style.maxHeight) {
        content.style.maxHeight = null;
        content.style.padding = "0 30px";
        icon.innerText = "+";
    } else {
        // Close all other open categories first (Optional)
        document.querySelectorAll('.category-content').forEach(item => {
            item.style.maxHeight = null;
            const otherIcon = document.getElementById('icon-' + item.id);
            if (otherIcon) otherIcon.innerText = "+";
        });

        content.style.maxHeight = content.scrollHeight + "px";
        content.style.padding = "30px";
        icon.innerText = "−";
    }
}

// 2. MOBILE MENU TOGGLE
const menuToggle = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('#nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 3. CART LOGIC
let cart = [];

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}

function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI();
    document.getElementById('cart-sidebar').classList.add('open');
}

function updateCartUI() {
    const cartItemsElement = document.getElementById('cart-items');
    const totalElement = document.getElementById('cart-total');
    let total = 0;

    cartItemsElement.innerHTML = '';
    cart.forEach(item => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `<span>${item.name}</span><span>Rs ${item.price}</span>`;
        cartItemsElement.appendChild(div);
    });
    totalElement.innerText = `Rs ${total}`;
}

    // Toggle the clicked category
    content.classList.toggle('open');
    
    // Change the icon from '+' to '−'
    const btnSpan = content.previousElementSibling.querySelector('span');
    if (content.classList.contains('open')) {
        btnSpan.innerText = '−';
    } else {
        btnSpan.innerText = '+';
    }
}

// 5. SMOOTH SCROLL & AUTO-CLOSE MOBILE NAV
// Ensures that clicking a link scrolls smoothly and closes the mobile sidebar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        
        // Only prevent default if it's an internal link
        if (targetId !== "#") {
            e.preventDefault();
            navLinks.classList.remove('active'); // Close mobile menu
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});