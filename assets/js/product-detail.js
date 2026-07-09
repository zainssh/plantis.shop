/*
 * Shared product detail page logic (gallery, image modal, tabs, FAQ,
 * cart/wishlist, notifications and contact links).
 *
 * Each product page defines a global `PRODUCT` object before loading this
 * script:
 *
 *   <script>
 *     const PRODUCT = {
 *         name: "...",
 *         price: "... MAD",
 *         images: ["assets/images/...", ...]
 *     };
 *   </script>
 *   <script src="assets/js/product-detail.js"></script>
 */

// Variables globales
let currentImageIndex = 0;
let currentTab = 'description';
let isModalOpen = false;

// Initialisation de la page
document.addEventListener('DOMContentLoaded', function() {
    initGallery();
    initTabs();
    initScroll();
    initCart();
    initEventListeners();
    updateContactInfo();
});

// Initialisation de la galerie
function initGallery() {
    const gallery = document.getElementById('thumbnailGallery');
    const mainImage = document.getElementById('mainProductImage');

    if (!gallery || !mainImage) return;

    // Nettoyer la galerie
    gallery.innerHTML = '';

    // Ajouter les miniatures
    PRODUCT.images.forEach((image, index) => {
        const thumb = document.createElement('div');
        thumb.className = 'thumbnail-item' + (index === 0 ? ' active' : '');
        thumb.onclick = () => changeMainImage(image, index);
        thumb.setAttribute('aria-label', `Voir l'image ${index + 1}`);

        const img = document.createElement('img');
        img.src = image;
        img.alt = `${PRODUCT.name} - Vue ${index + 1}`;
        img.className = 'thumbnail-img';
        img.loading = 'lazy';

        thumb.appendChild(img);
        gallery.appendChild(thumb);
    });

    // Rendre l'image principale cliquable
    mainImage.addEventListener('click', () => openImageModal(0));
}

// Changer l'image principale
function changeMainImage(imageSrc, index) {
    const mainImage = document.getElementById('mainProductImage');
    if (!mainImage) return;

    // Ajouter un effet de chargement
    mainImage.style.opacity = '0.7';

    setTimeout(() => {
        mainImage.src = imageSrc;
        mainImage.alt = `${PRODUCT.name} - Vue principale`;
        mainImage.style.opacity = '1';

        // Mettre à jour les miniatures actives
        document.querySelectorAll('.thumbnail-item').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        currentImageIndex = index;

        // Mettre à jour le bouton de zoom
        const zoomBtn = document.querySelector('.image-zoom-btn');
        if (zoomBtn) {
            zoomBtn.onclick = () => openImageModal(index);
        }
    }, 200);
}

// Ouvrir l'image en modal
function openImageModal(index) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');

    if (!modal || !modalImage) return;

    currentImageIndex = index;
    modalImage.src = PRODUCT.images[index];
    modalImage.alt = `${PRODUCT.name} - Vue détaillée`;
    modal.classList.add('active');
    isModalOpen = true;

    // Empêcher le défilement de la page
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
}

// Fermer la modal
function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.remove('active');
    isModalOpen = false;

    // Restaurer le défilement
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
}

// Image précédente
function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + PRODUCT.images.length) % PRODUCT.images.length;
    document.getElementById('modalImage').src = PRODUCT.images[currentImageIndex];
}

// Image suivante
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % PRODUCT.images.length;
    document.getElementById('modalImage').src = PRODUCT.images[currentImageIndex];
}

// Gestion des onglets
function initTabs() {
    // Activer le premier onglet par défaut
    switchTab('description', true);
}

function switchTab(tabId, isInitialLoad = false) {
    // Désactiver tous les onglets
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
    });

    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Activer l'onglet sélectionné
    const activeBtn = document.querySelector(`[onclick="switchTab('${tabId}')"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        activeBtn.setAttribute('aria-selected', 'true');
    }

    const activeContent = document.getElementById(tabId);
    if (activeContent) {
        activeContent.classList.add('active');
    }

    currentTab = tabId;

    // Faire défiler jusqu'à l'onglet sur mobile
    if (!isInitialLoad && window.innerWidth < 768) {
        activeContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// FAQ Toggle
function toggleFAQ(element) {
    const item = element.closest('.faq-item');
    const isActive = item.classList.contains('active');

    // Fermer tous les autres FAQ
    document.querySelectorAll('.faq-item').forEach(faq => {
        if (faq !== item) {
            faq.classList.remove('active');
        }
    });

    // Basculer l'état actuel
    item.classList.toggle('active');

    // Mettre à jour l'aria-expanded
    const toggleBtn = item.querySelector('.faq-toggle');
    if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', !isActive);
    }
}

// Gestion du scroll
function initScroll() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function() {
        // Afficher/masquer le bouton back to top
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // Désactiver le défilement quand la modal est ouverte
        if (isModalOpen) {
            window.scrollTo(0, 0);
        }
    });

    // Empêcher le défilement du body quand on est dans la modal
    document.addEventListener('touchmove', function(e) {
        if (isModalOpen) {
            e.preventDefault();
        }
    }, { passive: false });
}

// Retour en haut
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Initialiser le panier
function initCart() {
    const cart = JSON.parse(localStorage.getItem('plantesShopCart') || '[]');
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Ajouter au panier
function addToCart() {
    const cart = JSON.parse(localStorage.getItem('plantesShopCart') || '[]');

    cart.push({
        name: PRODUCT.name,
        price: PRODUCT.price.replace(/[^0-9]/g, ''),
        quantity: 1,
        image: PRODUCT.images[0]
    });

    localStorage.setItem('plantesShopCart', JSON.stringify(cart));

    // Mettre à jour le compteur
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;

    showNotification('Produit ajouté au panier!', 'success');
}

// Ajouter aux favoris
function addToWishlist() {
    const wishlist = JSON.parse(localStorage.getItem('plantesShopWishlist') || '[]');

    if (!wishlist.find(item => item.name === PRODUCT.name)) {
        wishlist.push({
            name: PRODUCT.name,
            price: PRODUCT.price,
            image: PRODUCT.images[0],
            url: window.location.href,
            date: new Date().toISOString()
        });

        localStorage.setItem('plantesShopWishlist', JSON.stringify(wishlist));

        // Afficher notification
        showNotification('Produit ajouté aux favoris!', 'success');

        // Animer le cœur
        const heart = event.currentTarget.querySelector('i');
        heart.classList.remove('far');
        heart.classList.add('fas');
        event.currentTarget.style.color = '#DC3545';
        event.currentTarget.style.borderColor = '#DC3545';
    } else {
        showNotification('Ce produit est déjà dans vos favoris', 'info');
    }
}

// Mettre à jour les infos de contact
function updateContactInfo() {
    const phone = '+212661193752';
    const whatsapp = '212763594862';

    // Mettre à jour les liens WhatsApp
    document.querySelectorAll('.whatsapp-btn-large').forEach(link => {
        const productName = encodeURIComponent(PRODUCT.name);
        const price = encodeURIComponent(PRODUCT.price);
        link.href = `https://wa.me/${whatsapp}?text=Bonjour%20Plantes%20Shop%2C%20je%20suis%20int%C3%A9ress%C3%A9%20par%20${productName}%20%28${price}%29`;
    });
}

// Afficher notification
function showNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification-toast');
    existingNotifications.forEach(notification => notification.remove());

    const toast = document.createElement('div');
    toast.className = 'notification-toast';

    const typeClass = {
        'success': 'success',
        'error': 'error',
        'info': 'info',
        'warning': 'warning'
    }[type] || 'info';

    const icon = {
        'success': 'fa-check-circle',
        'error': 'fa-exclamation-circle',
        'info': 'fa-info-circle',
        'warning': 'fa-exclamation-triangle'
    }[type] || 'fa-info-circle';

    toast.innerHTML = `
        <div style="background: ${type === 'success' ? '#28A745' : type === 'error' ? '#DC3545' : '#17A2B8'}; 
                    color: white; 
                    padding: 12px 16px; 
                    border-radius: 8px; 
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    animation: slideIn 0.3s ease;
                    max-width: 90vw;">
            <i class="fas ${icon}" style="font-size: 1.2rem;"></i>
            <span style="font-size: 0.95rem;">${message}</span>
        </div>
    `;

    // Positionner la notification
    toast.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        z-index: 10000;
        max-width: 90vw;
    `;

    document.body.appendChild(toast);

    // Ajouter les animations CSS si elles n'existent pas
    if (!document.querySelector('#notification-animations')) {
        const style = document.createElement('style');
        style.id = 'notification-animations';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Initialiser les écouteurs d'événements
function initEventListeners() {
    // Échap pour fermer la modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && isModalOpen) {
            closeModal();
        }

        if (isModalOpen) {
            if (e.key === 'ArrowLeft') prevImage();
            if (e.key === 'ArrowRight') nextImage();
        }
    });

    // Fermer la modal en cliquant à l'extérieur
    document.getElementById('imageModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // Gestion du touch sur mobile pour la modal
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', function(e) {
        if (isModalOpen) {
            touchStartX = e.changedTouches[0].screenX;
        }
    });

    document.addEventListener('touchend', function(e) {
        if (isModalOpen) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe gauche -> image suivante
                nextImage();
            } else {
                // Swipe droite -> image précédente
                prevImage();
            }
        }
    }

    // Empêcher le zoom sur les boutons
    document.querySelectorAll('button, a').forEach(element => {
        element.addEventListener('touchstart', function(e) {
            if (e.touches.length > 1) {
                e.preventDefault();
            }
        }, { passive: false });
    });

    // Optimiser le chargement des images
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');

        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

// Détecter et ajuster pour iOS
function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
}

// Ajustements spécifiques pour iOS
if (isIOS()) {
    document.addEventListener('DOMContentLoaded', function() {
        // Fix pour la hauteur de la fenêtre sur iOS
        function setVH() {
            let vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }

        setVH();
        window.addEventListener('resize', setVH);
        window.addEventListener('orientationchange', setVH);
    });
}
