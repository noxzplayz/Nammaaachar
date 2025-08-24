// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Sample products data (will be replaced with Firebase data later)
const products = [
    {
        id: 1,
        name: "Lemon Pickle",
        description: "Tangy & Salty - A perfect blend of fresh lemons and traditional spices",
        weight: "100g",
        price: 120,
        image: "🍋"
    },
    {
        id: 2,
        name: "Mango Pickle",
        description: "Spicy & Aromatic - Made with raw mangoes and authentic spices",
        weight: "200g",
        price: 180,
        image: "🥭"
    },
    {
        id: 3,
        name: "Mixed Vegetable Pickle",
        description: "Assorted vegetables in a flavorful spice mix",
        weight: "250g",
        price: 200,
        image: "🥕"
    }
];

// Load products into the grid
function loadProducts() {
    const productsContainer = document.getElementById('products-container');
    productsContainer.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <p class="product-weight">Weight: ${product.weight}</p>
            <p class="product-price">₹${product.price}</p>
            <button class="btn btn-primary order-btn" data-product="${product.name}">
                Order Now
            </button>
        `;
        productsContainer.appendChild(productCard);
    });

    // Add event listeners to order buttons
    document.querySelectorAll('.order-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productName = e.target.getAttribute('data-product');
            const product = products.find(p => p.name === productName);
            if (product) {
                openWhatsAppOrder(product);
            }
        });
    });
}

// Open WhatsApp with pre-filled order message
function openWhatsAppOrder(product) {
    const message = `Hello! I'd like to order ${product.name} (${product.weight}) for ₹${product.price}.`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // Simple validation
        if (!name || !phone || !message) {
            alert('Please fill in all fields');
            return;
        }

        // Send message via WhatsApp
        const whatsappMessage = `Name: ${name}\nPhone: ${phone}\nMessage: ${message}`;
        const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank');

        // Reset form
        contactForm.reset();
        
        alert('Thank you for your message! We will contact you soon.');
    });
}

// Smooth scrolling for navigation links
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

// Intersection Observer for animations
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

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    // Load products
    loadProducts();

    // Set up animations
    const animatedElements = document.querySelectorAll('.product-card, .quality-card, .testimonial-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add loading animation to hero image
    const pickleJar = document.querySelector('.pickle-jar');
    if (pickleJar) {
        setTimeout(() => {
            pickleJar.style.transform = 'scale(1.1) rotate(5deg)';
        }, 500);
    }
});

// Firebase integration placeholder (for future use)
class FirebaseService {
    constructor() {
        // This will be implemented when Firebase is set up
        this.initialized = false;
    }

    async initialize() {
        // Firebase initialization code will go here
        this.initialized = true;
        console.log('Firebase initialized');
    }

    async getProducts() {
        if (!this.initialized) {
            console.warn('Firebase not initialized');
            return products; // Return sample data
        }
        
        // Firebase Firestore query will go here
        // return await firebase.firestore().collection('products').get();
    }

    async submitContactForm(data) {
        if (!this.initialized) {
            console.warn('Firebase not initialized');
            return;
        }
        
        // Firebase Firestore add document will go here
        // await firebase.firestore().collection('contacts').add(data);
    }
}

// Initialize Firebase service (commented out for now)
// const firebaseService = new FirebaseService();
// firebaseService.initialize().catch(console.error);

// Handle page load
window.addEventListener('load', () => {
    // Add loaded class for any post-load animations
    document.body.classList.add('loaded');
});

// Error handling for images
document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') {
        e.target.style.display = 'none';
    }
}, true);
