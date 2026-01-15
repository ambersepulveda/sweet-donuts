  // Datos de productos
        const products = [
            {
                id: 1,
                name: "Pink Glazed Donut",
                description: "Classic donut with pink strawberry glaze and colorful sprinkles.",
                price: 2.50,
                image: "https://images.unsplash.com/photo-1514517220017-8ce97a34a7b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                bgColor: "bg-pink-100",
                textColor: "text-pink-800",
                animation: "fadeInUp"
            },
            {
                id: 2,
                name: "Chocolate Dream",
                description: "Rich chocolate donut topped with Belgian chocolate and nuts.",
                price: 3.00,
                image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                bgColor: "bg-purple-100",
                textColor: "text-purple-800",
                animation: "fadeInUp"
            },
            {
                id: 3,
                name: "Blueberry Bliss",
                description: "Fluffy donut with blueberry glaze and shredded coconut.",
                price: 2.75,
                image: "https://d2tia7vv3gtbtd.cloudfront.net/product_images/blueberry-bliss-cheezecake/635142e805e1810018fbe26f/zoom.jpg?c=1666290213",
                bgColor: "bg-blue-100",
                textColor: "text-blue-800",
                animation: "fadeInUp"
            },
            {
                id: 4,
                name: "Strawberry Filled",
                description: "Soft donut filled with fresh strawberry cream.",
                price: 3.25,
                image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                bgColor: "bg-red-100",
                textColor: "text-red-800",
                animation: "fadeInUp"
            },
            {
                id: 5,
                name: "Matcha Delight",
                description: "Premium donut with matcha tea glaze and almonds.",
                price: 3.50,
                image: "https://images.unsplash.com/photo-1626094309830-abbb0c99da4a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                bgColor: "bg-green-100",
                textColor: "text-green-800",
                animation: "fadeInUp"
            },
            {
                id: 6,
                name: "Red Velvet",
                description: "Red velvet donut with cream cheese frosting.",
                price: 3.75,
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Red_Velvet_Cake_Waldorf_Astoria.jpg/1200px-Red_Velvet_Cake_Waldorf_Astoria.jpg",
                bgColor: "bg-pink-200",
                textColor: "text-pink-900",
                animation: "fadeInUp"
            },
            {
                id: 7,
                name: "Caramel Swirl",
                description: "Delicious donut with rich caramel glaze and sea salt.",
                price: 3.20,
                image: "https://i.pinimg.com/736x/be/f0/5f/bef05f8ac80439c23fb1a66c5379bbc3.jpg",
                bgColor: "bg-yellow-100",
                textColor: "text-yellow-800",
                animation: "fadeInUp"
            },
            {
                id: 8,
                name: "Vanilla Sprinkle",
                description: "Classic vanilla donut with rainbow sprinkles.",
                price: 2.80,
                image: "https://images.unsplash.com/photo-1623334044303-241021148842?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
                bgColor: "bg-indigo-100",
                textColor: "text-indigo-800",
                animation: "fadeInUp"
            },
            {
                id: 9,
                name: "Lemon Zest",
                description: "Tangy lemon glaze with fresh lemon zest topping.",
                price: 3.10,
                image: "https://img.freepik.com/premium-photo/yellow-organic-lemons-zest-special-tool-grater-peel-lemon-zest-black-background-banner-menu-recipe-place-text-top-view_114941-5192.jpg?w=2000",
                bgColor: "bg-lime-100",
                textColor: "text-lime-800",
                animation: "fadeInUp"
            }
        ];
// Datos de ofertas - CORREGIDO
const offers = [
    {
        id: 1,
        name: "Donut Dozen",
        description: "Get a dozen of our most popular donuts with a 20% discount.",
        originalPrice: 30.00,
        discountPrice: 24.00,
        discount: "20% OFF",
        image: "https://c8.alamy.com/comp/F88YE6/picture-of-donut-box-with-one-dozen-assorted-doughnuts-F88YE6.jpg",
        animation: "slide-in-le"
    },
    {
        id: 2,
        name: "Breakfast Combo",
        description: "Enjoy your favorite donut with a special coffee.",
        originalPrice: 6.50,
        discountPrice: 5.50,
        discount: "15% OFF",
        image: "https://thumbs.dreamstime.com/b/traditional-breakfast-19113442.jpg",
        animation: "slide-in-right"
    },
    {
        id: 3,
        name: "Family Pack",
        description: "Perfect for sharing with family - 18 assorted donuts.",
        originalPrice: 45.00,
        discountPrice: 36.00,
        discount: "20% OFF",
        image: "https://d2tia7vv3gtbtd.cloudfront.net/product_images/blueberry-bliss-cheezecake/635142e805e1810018fbe26f/zoom.jpg?c=1666290213",
        animation: "fade-in-up" // Cambiado a fade-in-up para ser diferente
    },
    {
        id: 4,
        name: "Sweet Party Box",
        description: "24 mini donuts perfect for parties and events.",
        originalPrice: 35.00,
        discountPrice: 28.00,
        discount: "20% OFF",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        animation: "fade-in-up" // También fade-in-up
    }
];

        // Carrito de compras
        let cart = [];
        let cartTotal = 0;

        // Inicializar la página
        document.addEventListener('DOMContentLoaded', function() {
            initParticles();
            initCarousel3D();
            renderProducts();
            renderOffers();
            setupEventListeners();
            initAnimations();
            initScrollEffects();
        });

        // Partículas de fondo
        function initParticles() {
            const container = document.getElementById('particles-container');
            const colors = ['#f9a8d4', '#f472b6', '#c084fc', '#fde047', '#93c5fd', '#86efac'];
            
            for (let i = 0; i < 50; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                const size = Math.random() * 20 + 5;
                const color = colors[Math.floor(Math.random() * colors.length)];
                
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.backgroundColor = color;
                particle.style.left = `${Math.random() * 100}vw`;
                particle.style.top = `${Math.random() * 100}vh`;
                particle.style.opacity = Math.random() * 0.5 + 0.1;
                
                // Animación de partículas
                gsap.to(particle, {
                    x: 'random(-100, 100)',
                    y: 'random(-100, 100)',
                    duration: 'random(10, 20)',
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });
                
                container.appendChild(particle);
            }
        }

        // Carrusel 3D
        function initCarousel3D() {
            const slides = document.querySelectorAll('.carousel-3d-slide');
            const indicators = document.querySelectorAll('.carousel-3d-indicator');
            const prevBtn = document.getElementById('prevBtn3d');
            const nextBtn = document.getElementById('nextBtn3d');
            
            let currentSlide = 0;
            const totalSlides = slides.length;
            
            function showSlide(index) {
                // Posicionar slides en 3D
                slides.forEach((slide, i) => {
                    const offset = (i - index) * 100;
                    const zIndex = totalSlides - Math.abs(i - index);
                    const opacity = i === index ? 1 : 0.3;
                    const scale = i === index ? 1 : 0.8;
                    
                    gsap.to(slide, {
                        x: `${offset}%`,
                        zIndex: zIndex,
                        opacity: opacity,
                        scale: scale,
                        rotationY: i === index ? 0 : (i < index ? -30 : 30),
                        duration: 0.7,
                        ease: 'power2.out'
                    });
                });
                
                // Actualizar indicadores
                indicators.forEach((indicator, i) => {
                    if (i === index) {
                        indicator.style.backgroundColor = '#db2777';
                        indicator.style.transform = 'scale(1.5)';
                    } else {
                        indicator.style.backgroundColor = 'white';
                        indicator.style.transform = 'scale(1)';
                    }
                });
                
                currentSlide = index;
            }
            
            showSlide(0);
            
            prevBtn.addEventListener('click', function() {
                let newIndex = currentSlide - 1;
                if (newIndex < 0) {
                    newIndex = totalSlides - 1;
                }
                showSlide(newIndex);
            });
            
            nextBtn.addEventListener('click', function() {
                let newIndex = currentSlide + 1;
                if (newIndex >= totalSlides) {
                    newIndex = 0;
                }
                showSlide(newIndex);
            });
            
            indicators.forEach((indicator, index) => {
                indicator.addEventListener('click', function() {
                    showSlide(index);
                });
            });
            
            // Cambio automático cada 5 segundos
            setInterval(function() {
                let newIndex = currentSlide + 1;
                if (newIndex >= totalSlides) {
                    newIndex = 0;
                }
                showSlide(newIndex);
            }, 5000);
        }

        // Renderizar productos con animaciones
        function renderProducts() {
            const productsContainer = document.getElementById('productsGrid');
            
            products.forEach((product, index) => {
                const productCard = document.createElement('div');
                productCard.className = `product-card ${product.bgColor} rounded-3xl overflow-hidden shadow-xl ${product.animation}`;
                productCard.style.animationDelay = `${index * 0.1}s`;
                
                productCard.innerHTML = `
                    <div class="relative overflow-hidden">
                        <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover transition-transform duration-500">
                        <div class="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold pulse-glow">
                            HOT
                        </div>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-bold ${product.textColor} mb-2">${product.name}</h3>
                        <p class="${product.textColor.replace('800', '600')} mb-4">${product.description}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-2xl font-bold ${product.textColor}">$${product.price.toFixed(2)}</span>
                            <button class="add-to-cart morph-button px-4 py-2 text-sm" data-id="${product.id}">
                                <i class="fas fa-cart-plus mr-1"></i>Add to Cart
                            </button>
                        </div>
                    </div>
                `;
                productsContainer.appendChild(productCard);
            });
        }

        // Renderizar ofertas con animaciones
        function renderOffers() {
            const offersContainer = document.getElementById('offersGrid');
            
            offers.forEach((offer, index) => {
                const offerCard = document.createElement('div');
                offerCard.className = `bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row ${offer.animation}`;
                offerCard.style.animationDelay = `${index * 0.2}s`;
                
                offerCard.innerHTML = `
                    <div class="md:w-2/5 relative overflow-hidden">
                        <img src="${offer.image}" alt="${offer.name}" class="w-full h-64 md:h-full object-cover transition-transform duration-500 hover:scale-110">
                        <div class="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold pulse-glow">
                            ${offer.discount}
                        </div>
                    </div>
                    <div class="md:w-3/5 p-6">
                        <h3 class="text-2xl font-bold text-pink-800 mb-4">${offer.name}</h3>
                        <p class="text-pink-600 mb-6">${offer.description}</p>
                        <div class="flex justify-between items-center">
                            <div>
                                <span class="text-lg line-through text-gray-500">$${offer.originalPrice.toFixed(2)}</span>
                                <span class="text-3xl font-bold text-pink-700 ml-2">$${offer.discountPrice.toFixed(2)}</span>
                            </div>
                            <button class="add-to-cart morph-button px-4 py-2 text-sm" data-id="${offer.id}" data-is-offer="true">
                                Get Offer
                            </button>
                        </div>
                    </div>
                `;
                offersContainer.appendChild(offerCard);
            });
        }

        // Configurar event listeners
        function setupEventListeners() {
            // Añadir productos al carrito
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
                    const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.closest('.add-to-cart');
                    const productId = parseInt(button.getAttribute('data-id'));
                    const isOffer = button.getAttribute('data-is-offer') === 'true';
                    
                    addToCart(productId, isOffer);
                    
                    // Efecto de partículas al añadir al carrito
                    createParticles(e.clientX, e.clientY);
                }
                
                // Eliminar productos del carrito
                if (e.target.classList.contains('remove-item') || e.target.closest('.remove-item')) {
                    const button = e.target.classList.contains('remove-item') ? e.target : e.target.closest('.remove-item');
                    const itemId = parseInt(button.getAttribute('data-id'));
                    const isOffer = button.getAttribute('data-is-offer') === 'true';
                    
                    removeFromCart(itemId, isOffer);
                }
            });
            
            // Mostrar/ocultar carrito con animación
            document.getElementById('cartButton').addEventListener('click', function() {
                const dropdown = document.getElementById('cartDropdown');
                if (dropdown.classList.contains('hidden')) {
                    dropdown.classList.remove('hidden');
                    setTimeout(() => {
                        dropdown.classList.remove('scale-95', 'opacity-0');
                        dropdown.classList.add('scale-100', 'opacity-100');
                    }, 10);
                } else {
                    dropdown.classList.add('scale-95', 'opacity-0');
                    setTimeout(() => {
                        dropdown.classList.add('hidden');
                    }, 300);
                }
            });
            
            // Cerrar carrito al hacer clic fuera
            document.addEventListener('click', function(e) {
                if (!e.target.closest('#cartButton') && !e.target.closest('#cartDropdown')) {
                    const dropdown = document.getElementById('cartDropdown');
                    if (!dropdown.classList.contains('hidden')) {
                        dropdown.classList.add('scale-95', 'opacity-0');
                        setTimeout(() => {
                            dropdown.classList.add('hidden');
                        }, 300);
                    }
                }
            });
        }

        // Inicializar animaciones GSAP
        function initAnimations() {
            // Animación de contadores
            const counters = document.querySelectorAll('.counter');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                gsap.to(counter, {
                    innerText: target,
                    duration: 2,
                    snap: { innerText: 1 },
                    stagger: 1,
                    scrollTrigger: {
                        trigger: counter,
                        start: 'top 80%',
                    }
                });
            });
            
            // Animación de barras de progreso
            const progressBars = document.querySelectorAll('.progress-fill');
            progressBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                gsap.to(bar, {
                    width: `${width}%`,
                    duration: 1.5,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: bar,
                        start: 'top 80%',
                    }
                });
            });
            
           // Animación de elementos al hacer scroll - CORREGIDO
gsap.registerPlugin(ScrollTrigger);

// Para fade-in-up
gsap.utils.toArray('.fade-in-up').forEach(element => {
    gsap.from(element, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        }
    });
});

// Para slide-in-left
gsap.utils.toArray('.slide-in-left').forEach(element => {
    gsap.from(element, {
        opacity: 0,
        x: -50,
        y: 20,
        duration: 1,
        scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        }
    });
});

// Para slide-in-right
gsap.utils.toArray('.slide-in-right').forEach(element => {
    gsap.from(element, {
        opacity: 0,
        x: 50,
        y: 20,
        duration: 1,
        scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        }
    });
});

            // Animación para la galería
            gsap.utils.toArray('.gallery-item').forEach((item, i) => {
                gsap.from(item, {
                    opacity: 0,
                    y: 50,
                    duration: 0.8,
                    delay: i * 0.1,
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                    }
                });
            });
        }

        // Efectos de scroll
        function initScrollEffects() {
            // Header sticky con efecto
            window.addEventListener('scroll', function() {
                const header = document.getElementById('mainHeader');
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
            
            // Smooth scroll para navegación
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        gsap.to(window, {
                            duration: 1,
                            scrollTo: {
                                y: targetElement,
                                offsetY: 80
                            },
                            ease: 'power2.inOut'
                        });
                    }
                });
            });
        }

        // Crear partículas al hacer clic
        function createParticles(x, y) {
            const colors = ['#f9a8d4', '#f472b6', '#c084fc', '#fde047'];
            
            for (let i = 0; i < 10; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                particle.style.position = 'fixed';
                
                const size = Math.random() * 10 + 5;
                const color = colors[Math.floor(Math.random() * colors.length)];
                
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.backgroundColor = color;
                particle.style.left = `${x}px`;
                particle.style.top = `${y}px`;
                particle.style.borderRadius = '50%';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '1000';
                
                document.body.appendChild(particle);
                
                // Animación de partículas
                gsap.to(particle, {
                    x: `random(-100, 100)`,
                    y: `random(-100, 100)`,
                    opacity: 0,
                    scale: 0,
                    duration: 1,
                    ease: 'power2.out',
                    onComplete: () => {
                        document.body.removeChild(particle);
                    }
                });
            }
        }

        // Añadir producto al carrito
        function addToCart(productId, isOffer) {
            let product;
            
            if (isOffer) {
                product = offers.find(p => p.id === productId);
                product.name = `OFFER: ${product.name}`;
                product.price = product.discountPrice;
            } else {
                product = products.find(p => p.id === productId);
            }
            
            const existingItem = cart.find(item => item.id === product.id && item.isOffer === isOffer);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    isOffer: isOffer
                });
            }
            
            updateCart();
            showCartNotification(product.name);
        }

        // Eliminar producto del carrito
        function removeFromCart(itemId, isOffer) {
            const itemIndex = cart.findIndex(item => item.id === itemId && item.isOffer === isOffer);
            
            if (itemIndex !== -1) {
                if (cart[itemIndex].quantity > 1) {
                    cart[itemIndex].quantity -= 1;
                } else {
                    cart.splice(itemIndex, 1);
                }
                
                updateCart();
            }
        }

        // Actualizar carrito con animaciones
        function updateCart() {
            const cartItems = document.getElementById('cartItems');
            const cartCount = document.getElementById('cartCount');
            const cartTotalElement = document.getElementById('cartTotal');
            
            // Limpiar carrito
            cartItems.innerHTML = '';
            cartTotal = 0;
            
            // Añadir items al carrito con animación
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                cartTotal += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'flex justify-between items-center py-3 border-b border-gray-200 cart-item-enter';
                
                cartItem.innerHTML = `
                    <div class="flex-1">
                        <div class="font-medium text-sm">${item.name}</div>
                        <div class="text-xs text-gray-500">$${item.price.toFixed(2)} x ${item.quantity}</div>
                    </div>
                    <div class="flex items-center">
                        <span class="font-bold text-sm mr-3">$${itemTotal.toFixed(2)}</span>
                        <button class="remove-item text-red-500 hover:text-red-700 text-sm transition-colors duration-300" data-id="${item.id}" data-is-offer="${item.isOffer}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
                
                cartItems.appendChild(cartItem);
                
                // Animación de entrada
                setTimeout(() => {
                    cartItem.classList.add('cart-item-enter-active');
                }, index * 100);
            });
            
            // Actualizar contador y total
            cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
            cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
            
            // Mostrar mensaje si el carrito está vacío
            if (cart.length === 0) {
                cartItems.innerHTML = '<div class="text-center text-gray-500 py-4 text-sm">Your cart is empty</div>';
            }
        }

        // Mostrar notificación de carrito
        function showCartNotification(productName) {
            const notification = document.getElementById('cartNotification');
            const notificationText = document.getElementById('notificationText');
            
            notificationText.textContent = `${productName} added to cart`;
            
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }