
        // ============================================
        // CONFIGURATION & DONNÉES
        // ============================================
        const CONTACT_INFO = {
            phone: "+212661193752",
            whatsapp: "+212763594862",
            email: "contact.plantes.shop@gmail.com",
            instagram: "https://www.instagram.com/plantes.shop?igsh=MXJqazNqYzJ2ZWJmMg%3D%3D&utm_source=qr",
            tiktok: "https://www.tiktok.com/@plantes.shop?_r=1&_t=ZS-93HwNTfajyx",
            facebook: "https://www.facebook.com/share/1AXMR4qd4A/?mibextid=wwXIfr"
        };

        const CONFIG = {
            freeShippingThreshold: 500,
            currency: 'MAD',
            languages: {
                fr: 'Français',
                ar: 'العربية',
                en: 'English'
            },
            defaultLanguage: 'fr'
        };

        // Données des produits (réelles)
        const PRODUCTS = [
            {
                id: 9,
                name: "Oliviers de Grande Taille",
                name_ar: "أشجار الزيتون كبيرة الحجم",
                name_en: "Large Olive Trees",
                price: 0,
                onDemand: true,
                category: "exterior",
                subcategory: "trees",
                images: [
                    "assets/images/olive-gallery-13.jpeg",
                    "assets/images/olive-gallery-24.jpeg",
                    "assets/images/olive-gallery-22.jpeg",
                    "assets/images/olive-gallery-21.jpeg",
                    "assets/images/olive-gallery-23.jpeg",
                    "assets/images/olive-gallery-19.jpeg",
                    "assets/images/olive-gallery-18.jpeg",
                    "assets/images/olive-gallery-17.jpeg",
                    "assets/images/olive-gallery-20.jpeg",
                    "assets/images/olive-gallery-16.jpeg",
                    "assets/images/olive-gallery-15.jpeg",
                    "assets/images/olive-gallery-14.jpeg"
                ],
                description: "Vente & Installation d’Oliviers de Grande Taille pour l'aménagement paysager. Large stock disponible.",
                description_ar: "بيع وتركيب أشجار الزيتون كبيرة الحجم لتنسيق الحدائق. لدينا مخزون كبير.",
                description_en: "Sale & Installation of Large Olive Trees for landscaping. Large stock available.",
                availability: 100,
                stock: 100,
                difficulty: "Moyen",
                height: "Sur mesure",
                rating: 5.0,
                reviews: 15,
                tags: ["exterieur", "olivier", "aménagement", "luxe"],
                isNew: true,
                isPopular: true,
                sku: "PS-OLV-LG-009"
            }
        ];

        const ARTICLES = [
            {
                id: 1,
                title: "10 Conseils pour Entretenir vos Plantes d'Intérieur en Hiver",
                image: "assets/images/olive-gallery-12.jpeg",
                date: "15 Mars 2024",
                readTime: "5 min",
                excerpt: "Découvrez comment protéger vos plantes pendant la saison froide et les maintenir en pleine santé jusqu'au printemps.",
                tags: ["Conseils", "Entretien", "Saison"],
                content: `
                    <h4>Introduction</h4>
                    <p>L'hiver peut être une période difficile pour les plantes d'intérieur. La baisse de luminosité, l'air sec causé par le chauffage et les courants d'air froid sont autant de défis à relever. Voici 10 conseils essentiels pour aider vos plantes à traverser la saison froide en pleine forme.</p>
                    
                    <h4>1. Réduisez l'arrosage</h4>
                    <p>En hiver, la plupart des plantes entrent en période de dormance et leur croissance ralentit. Elles ont donc besoin de moins d'eau. Laissez le terreau sécher davantage entre deux arrosages. Un excès d'eau peut rapidement entraîner la pourriture des racines.</p>
                    
                    <h4>2. Augmentez l'humidité</h4>
                    <p>Le chauffage assèche l'air, ce qui est néfaste pour de nombreuses plantes tropicales. Pour y remédier, vous pouvez :</p>
                    <ul>
                        <li>Vaporiser régulièrement le feuillage avec de l'eau non calcaire.</li>
                        <li>Placer les pots sur des plateaux remplis de billes d'argile et d'eau.</li>
                        <li>Utiliser un humidificateur d'air.</li>
                    </ul>
                    
                    <h4>3. Maximisez la lumière</h4>
                    <p>Rapprochez vos plantes des fenêtres les mieux exposées (généralement au sud) pour qu'elles profitent au maximum de la lumière naturelle, qui est plus faible en hiver. Pensez à nettoyer régulièrement les vitres.</p>
                `
            },
            {
                id: 2,
                title: "Top 5 des Plantes qui Purifient l'Air de votre Maison",
                image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                date: "28 Février 2024",
                readTime: "7 min",
                excerpt: "Certaines plantes sont particulièrement efficaces pour filtrer les polluants et améliorer la qualité de l'air intérieur.",
                tags: ["Santé", "Intérieur", "Purification"],
                content: `
                    <h4>Pourquoi purifier l'air intérieur ?</h4>
                    <p>Nos intérieurs sont souvent plus pollués que l'air extérieur à cause des composés organiques volatils (COV) émis par les peintures, les meubles, les produits d'entretien, etc. Heureusement, certaines plantes sont de véritables stations d'épuration naturelles.</p>

                    <h4>1. Le Sansevieria (Langue de belle-mère)</h4>
                    <p>C'est l'une des plantes les plus efficaces. Elle a la particularité de produire de l'oxygène la nuit, ce qui en fait une excellente plante pour la chambre à coucher. Elle filtre le benzène, le formaldéhyde et le trichloréthylène.</p>

                    <h4>2. Le Spathiphyllum (Fleur de lune)</h4>
                    <p>En plus de ses élégantes fleurs blanches, le Spathiphyllum est un champion de la purification, éliminant l'ammoniac, le benzène, le formaldéhyde et le trichloréthylène.</p>
                `
            },
            {
                id: 3,
                title: "Comment Créer un Jardin Méditerranéen au Maroc",
                image: "assets/images/olive-gallery-11.jpeg",
                date: "12 Février 2024",
                readTime: "10 min",
                excerpt: "Guide complet pour créer un jardin résistant à la sécheresse, typique du climat méditerranéen marocain.",
                tags: ["Jardinage", "Extérieur", "Climat"],
                content: `
                    <h4>Les principes du jardin méditerranéen</h4>
                    <p>Créer un jardin méditerranéen, c'est avant tout travailler avec le climat local, et non contre lui. Cela implique de choisir des plantes résistantes à la chaleur et à la sécheresse, d'économiser l'eau et de créer des espaces de vie ombragés.</p>

                    <h4>Choix des plantes</h4>
                    <p>Optez pour des espèces locales ou adaptées au climat marocain :</p>
                    <ul>
                        <li><b>Arbres :</b> Olivier, Arganier, Palmier dattier.</li>
                        <li><b>Arbustes :</b> Laurier-rose, Bougainvillier, Lavande, Romarin.</li>
                        <li><b>Plantes vivaces :</b> Agaves, Aloès, Gazanias.</li>
                    </ul>

                    <h4>Aménagement et paillage</h4>
                    <p>Utilisez des matériaux locaux comme la pierre et le gravier pour créer des allées et des terrasses. Le paillage minéral (gravier, pouzzolane) est essentiel pour limiter l'évaporation de l'eau et réduire la croissance des mauvaises herbes.</p>
                `
            }
        ];

        // ============================================
        // ÉTAT DE L'APPLICATION
        // ============================================
        function getStoredLanguage() {
            let stored = null;
            try {
                stored = localStorage.getItem('plantesShopLanguage');
            } catch (e) {
                console.warn('Unable to read language preference from localStorage:', e);
            }
            return (stored && CONFIG.languages[stored]) ? stored : CONFIG.defaultLanguage;
        }

        let state = {
            currentLanguage: getStoredLanguage(),
            currentFilter: 'all',
            currentSort: 'popular',
            displayedProducts: 6,
            currentHeroSlide: 0,
            currentTestimonial: 0,
            isMobileMenuOpen: false
        };

        // ============================================
        // INITIALISATION
        // ============================================
        document.addEventListener('DOMContentLoaded', () => {
            initializeApp();
            setupEventListeners();
            startAnimations();
        });

        function initializeApp() {
            // Rendre les produits
            initializeOliveShowcase(); // Remplacer renderProducts()
            
            // Mettre à jour la langue
            updateLanguage();
            
            // Démarrer le slider hero
            startHeroSlider();
            
            // Démarrer le slider témoignages
            startTestimonialSlider();
            
            // Vérifier le défilement pour le header
            checkScroll();
            
            // Observer les éléments pour les animations
            setupIntersectionObserver();

            // Injecter la section CTA et mettre à jour les infos de contact
            injectContactCTA();
            updateContactInfo();
        }

        function updateContactInfo() {
            const phoneUrl = `tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`;
            const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp.replace('+', '').replace(/\s/g, '')}`;
            const emailUrl = `mailto:${CONTACT_INFO.email}`;

            document.querySelectorAll('a[data-phone-link="true"]').forEach(el => el.href = phoneUrl);
            document.querySelectorAll('a[data-whatsapp-link="true"]').forEach(el => el.href = whatsappUrl);
            document.querySelectorAll('a[data-email-link="true"]').forEach(el => el.href = emailUrl);

            document.querySelectorAll('a[data-instagram-link="true"]').forEach(el => el.href = CONTACT_INFO.instagram);
            document.querySelectorAll('a[data-tiktok-link="true"]').forEach(el => el.href = CONTACT_INFO.tiktok);
            document.querySelectorAll('a[data-facebook-link="true"]').forEach(el => el.href = CONTACT_INFO.facebook);

            document.querySelectorAll('[data-phone-text="true"]').forEach(el => el.textContent = CONTACT_INFO.phone);
            document.querySelectorAll('[data-whatsapp-text="true"]').forEach(el => el.textContent = CONTACT_INFO.whatsapp);
            document.querySelectorAll('[data-email-text="true"]').forEach(el => el.textContent = CONTACT_INFO.email);

            // Signal other scripts that contact details are available on the page.
            document.dispatchEvent(new Event('contactInfoLoaded'));
        }

        // ============================================
        // INJECTION DYNAMIQUE DE CONTENU
        // ============================================
        function injectContactCTA() {
            // S'exécute uniquement sur les pages qui contiennent une section de produit
            const isProductPage = document.querySelector('.olive-showcase-section, .product-breadcrumb');
            const mainElement = document.querySelector('main');

            if (isProductPage && mainElement) {
                const contactSectionHTML = `
                    <section class="contact-cta-section section-padding">
                        <div class="container text-center">
                            <div class="section-title">
                                <h2>Vous ne trouvez pas ce que vous cherchez ?</h2>
                                <p>Notre pépinière regorge de trésors qui ne sont pas tous en ligne. Contactez-nous pour une demande spécifique !</p>
                            </div>
                            <div class="contact-buttons">
                                <a href="#" data-whatsapp-link="true" target="_blank" class="btn btn-primary btn-large">
                                    <i class="fab fa-whatsapp"></i> WhatsApp
                                </a>
                                <a href="#" data-phone-link="true" class="btn btn-secondary btn-large">
                                    <i class="fas fa-phone"></i> Appeler
                                </a>
                            </div>
                        </div>
                    </section>
                `;
                mainElement.insertAdjacentHTML('beforeend', contactSectionHTML);
            }
        }

        // ============================================
        // ÉCOUTEURS D'ÉVÉNEMENTS
        // ============================================
        function setupEventListeners() {
            // Helper to add event listener if element exists
            const on = (selector, event, handler) => {
                const element = document.querySelector(selector);
                if (element) {
                    element.addEventListener(event, handler);
                }
            };

            const onId = (id, event, handler) => {
                const element = document.getElementById(id);
                if (element) {
                    element.addEventListener(event, handler);
                }
            };
            
            // Header scroll
            window.addEventListener('scroll', checkScroll);
            
            // Menu mobile
            onId('mobileMenuButton', 'click', toggleMobileMenu);
            onId('closeMobileMenu', 'click', toggleMobileMenu);
            
            // Modals
            onId('modalOverlay', 'click', closeAllModals);
            onId('closeImageModal', 'click', closeImageModal);
            onId('prevImage', 'click', showPrevImage);
            onId('nextImage', 'click', showNextImage);

            // Témoignages navigation
            on('.prev-testimonial', 'click', prevTestimonial);
            on('.next-testimonial', 'click', nextTestimonial);
            
            // Formulaires
            onId('contactForm', 'submit', handleContactSubmit);
            onId('newsletterForm', 'submit', handleNewsletterSubmit);
            
            // Retour en haut
            onId('backToTop', 'click', scrollToTop);
            
            // Touche Échap pour fermer les modals
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeAllModals();
            });
            
            // Navigation fluide
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', smoothScroll);
            });

            // Image Gallery Event Delegation
            document.addEventListener('click', function(e) {
                const thumbnail = e.target.closest('.gallery-thumbnail');
                if (thumbnail) {
                    openImageModal(thumbnail);
                }
            });
        }

        // ============================================
        // IMAGE GALLERY MODAL
        // ============================================
        let currentImageIndex;
        let currentGallery;

        function openImageModal(thumbnail) {
            const modal = document.getElementById('imageModal');
            const modalImage = document.getElementById('modalImage');
            const gallery = thumbnail.closest('.image-gallery');

            if (!modal || !modalImage || !gallery) {
                console.warn('Image modal or gallery elements are missing from the DOM.');
                return;
            }

            currentGallery = Array.from(gallery.querySelectorAll('.gallery-thumbnail'));
            currentImageIndex = currentGallery.indexOf(thumbnail);
            
            modalImage.src = thumbnail.src;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeImageModal() {
            const modal = document.getElementById('imageModal');
            if (!modal) return;
            modal.classList.remove('active');
            if (!state.isCartOpen && !state.isMobileMenuOpen) {
                document.body.style.overflow = '';
            }
        }

        function showPrevImage() {
            const modalImage = document.getElementById('modalImage');
            if (!modalImage || !currentGallery || !currentGallery.length) return;
            currentImageIndex = (currentImageIndex - 1 + currentGallery.length) % currentGallery.length;
            modalImage.src = currentGallery[currentImageIndex].src;
        }

        function showNextImage() {
            const modalImage = document.getElementById('modalImage');
            if (!modalImage || !currentGallery || !currentGallery.length) return;
            currentImageIndex = (currentImageIndex + 1) % currentGallery.length;
            modalImage.src = currentGallery[currentImageIndex].src;
        }

        // ============================================
        // FONCTIONS DU HEADER
        // ============================================
        function checkScroll() {
            const header = document.getElementById('header');
            const backToTop = document.getElementById('backToTop');

            if (header) {
                header.classList.toggle('scrolled', window.scrollY > 100);
            }

            if (backToTop) {
                backToTop.classList.toggle('visible', window.scrollY > 500);
            }
        }

        function toggleMobileMenu() {
            const mobileNav = document.getElementById('mobileNav');
            if (!mobileNav) return;
            const isOpening = !mobileNav.classList.contains('active');
            
            state.isMobileMenuOpen = isOpening;
            mobileNav.classList.toggle('active');
            
            if (isOpening) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        }

        // ============================================
        // FONCTIONS DES PRODUITS
        // ============================================
        function initializeOliveShowcase() {
            const product = PRODUCTS.find(p => p.id === 9); // Hardcoded ID for olive tree
            if (!product) {
                console.error("Olive tree product not found.");
                return;
            }

            const galleryContainer = document.getElementById('oliveThumbnails');
            if (!galleryContainer) {
                return;
            }

            // Load thumbnails into the gallery
            galleryContainer.innerHTML = ''; // Clear container
            product.images.forEach((imgSrc, index) => {
                const thumb = document.createElement('img');
                thumb.src = imgSrc;
                thumb.alt = `${product.name} - vue ${index + 1}`;
                thumb.classList.add('gallery-thumbnail'); // Add class for modal functionality
                
                galleryContainer.appendChild(thumb);
            });
        }


        // ============================================
        // FONCTIONS DES SLIDERS
        // ============================================
        function startHeroSlider() {
            const slides = document.querySelectorAll('.hero-slide');
            const dots = document.querySelectorAll('.slider-dot');
            
            // Changer de slide toutes les 5 secondes
            setInterval(() => {
                state.currentHeroSlide = (state.currentHeroSlide + 1) % slides.length;
                updateHeroSlider();
            }, 5000);
            
            // Écouteurs pour les dots
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    state.currentHeroSlide = index;
                    updateHeroSlider();
                });
            });
        }

        function updateHeroSlider() {
            const slides = document.querySelectorAll('.hero-slide');
            const dots = document.querySelectorAll('.slider-dot');
            
            slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === state.currentHeroSlide);
            });
            
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === state.currentHeroSlide);
            });
        }

        function startTestimonialSlider() {
            const slides = document.querySelectorAll('.testimonial-slide');
            slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === state.currentTestimonial);
            });
        }

        function prevTestimonial() {
            const slides = document.querySelectorAll('.testimonial-slide');
            state.currentTestimonial = (state.currentTestimonial - 1 + slides.length) % slides.length;
            updateTestimonialSlider();
        }

        function nextTestimonial() {
            const slides = document.querySelectorAll('.testimonial-slide');
            state.currentTestimonial = (state.currentTestimonial + 1) % slides.length;
            updateTestimonialSlider();
        }

        function updateTestimonialSlider() {
            const slides = document.querySelectorAll('.testimonial-slide');
            slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === state.currentTestimonial);
            });
        }

        // ============================================
        // FONCTIONS DES FORMULAIRES
        // ============================================
        function handleContactSubmit(e) {
            e.preventDefault();
            
            const form = e.target;
            const successEl = document.getElementById('formSuccess');
            const errorEl = document.getElementById('formError');
            
            // Validation simple
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = 'var(--error-red)';
                } else {
                    field.style.borderColor = '';
                }
            });
            
            if (!isValid) {
                errorEl.style.display = 'block';
                successEl.style.display = 'none';
                showNotification('Veuillez remplir tous les champs obligatoires', 'error');
                return;
            }
            
            // Simuler l'envoi
            setTimeout(() => {
                successEl.style.display = 'block';
                errorEl.style.display = 'none';
                form.reset();
                showNotification('Message envoyé avec succès!', 'success');
                
                // Cacher le message après 5 secondes
                setTimeout(() => {
                    successEl.style.display = 'none';
                }, 5000);
            }, 1000);
        }

        function handleNewsletterSubmit(e) {
            e.preventDefault();
            const input = e.target.querySelector('input[type="email"]');
            
            if (!input.value || !isValidEmail(input.value)) {
                showNotification('Veuillez entrer une adresse email valide', 'error');
                return;
            }
            
            showNotification('Merci pour votre inscription à notre newsletter!', 'success');
            input.value = '';
        }

        // ============================================
        // FONCTIONS DE LANGUE
        // ============================================

        const TRANSLATIONS = {
            fr: {
                "logo_slogan": "Votre Oasis Verte",
                "nav_home": "<i class=\"fas fa-home\"></i> Accueil",
                "nav_products": "<i class=\"fas fa-leaf\"></i> Produits",
                "nav_services": "<i class=\"fas fa-concierge-bell\"></i> Services",
                "nav_blog": "<i class=\"fas fa-newspaper\"></i> Blog",
                "nav_contact": "<i class=\"fas fa-phone\"></i> Contact",
                "lang_fr": "Français",
                "lang_ar": "العربية",
                "lang_en": "English",
                "mobile_menu_title": "Menu",
                "mobile_home": "Accueil",
                "mobile_products": "Produits",
                "mobile_services": "Services",
                "mobile_blog": "Blog",
                "mobile_contact": "Contact",
                "mobile_call_us": "<i class=\"fas fa-phone\"></i> Appelez-nous",
                "mobile_whatsapp": "<i class=\"fab fa-whatsapp\"></i> WhatsApp",
                "hero_badge": "Collection Exclusive 2024",
                "hero_title": "Transformez Votre Espace en Oasis Verte",
                "hero_subtitle": "Venez découvrir notre pépinière exceptionnelle au Maroc, précisément dans la ville de Benslimane. Laissez-nous vous aider à créer votre propre havre de paix végétal",
                "hero_button_explore": "Explorer la Boutique",
                "hero_button_consult": "Consultation Gratuite",
                "hero_feature_delivery": "Livraison dans tout le Maroc",
                "hero_feature_guarantee": "Garantie de reprise 30 jours",
                "hero_feature_support": "Support expert 7j/7",
                "toast_language_changed": "Langue changée en",
                "products_section_title": "Nos Produits d'Exception",
                "products_section_subtitle": "Une sélection exclusive de Plantes Shop, organisée pour vous.",
                "category_trees": "Arbres et Grands Végétaux",
                "category_palms": "Palmiers",
                "category_indoor": "Plantes d'Intérieur",
                "category_cactus": "Cactus et Succulentes",
                "category_outdoor": "Plantes d'Extérieur",
                "visit_us_social": "Suivez-nous sur les réseaux sociaux"
            },
            ar: {
                "logo_slogan": "واحتك الخضراء",
                "nav_home": "<i class=\"fas fa-home\"></i> الرئيسية",
                "nav_products": "<i class=\"fas fa-leaf\"></i> المنتجات",
                "nav_services": "<i class=\"fas fa-concierge-bell\"></i> الخدمات",
                "nav_blog": "<i class=\"fas fa-newspaper\"></i> المدونة",
                "nav_contact": "<i class=\"fas fa-phone\"></i> اتصل بنا",
                "lang_fr": "Français",
                "lang_ar": "العربية",
                "lang_en": "English",
                "mobile_menu_title": "القائمة",
                "mobile_home": "الرئيسية",
                "mobile_products": "المنتجات",
                "mobile_services": "الخدمات",
                "mobile_blog": "المدونة",
                "mobile_contact": "اتصل بنا",
                "mobile_call_us": "<i class=\"fas fa-phone\"></i> اتصل بنا",
                "mobile_whatsapp": "<i class=\"fab fa-whatsapp\"></i> واتساب",
                "hero_badge": "تشكيلة حصرية 2024",
                "hero_title": "حوّل مساحتك إلى واحة خضراء",
                "hero_subtitle": "اكتشف أكثر من 500 نوع من النباتات المختارة بعناية، نصائح الخبراء وخدمة شخصية لإنشاء حديقة أحلامك.",
                "hero_button_explore": "اكتشف المتجر",
                "hero_button_consult": "استشارة مجانية",
                "hero_feature_delivery": "توصيل لجميع أنحاء المغرب",
                "hero_feature_guarantee": "ضمان استرجاع لمدة 30 يومًا",
                "hero_feature_support": "دعم فني 7/7 أيام",
                "toast_language_changed": "تم تغيير اللغة إلى",
                "products_section_title": "منتجاتنا الاستثنائية",
                "products_section_subtitle": "تشكيلة حصرية من بلانت شوب، منسقة لأجلكم.",
                "category_trees": "الأشجار والنباتات الكبيرة",
                "category_palms": "النخيل",
                "category_indoor": "النباتات الداخلية",
                "category_cactus": "الصبار والعصاريات",
                "category_outdoor": "النباتات الخارجية",
                "visit_us_social": "زورونا على مواقع التواصل"
            },
            en: {
                "logo_slogan": "Your Green Oasis",
                "nav_home": "<i class=\"fas fa-home\"></i> Home",
                "nav_products": "<i class=\"fas fa-leaf\"></i> Products",
                "nav_services": "<i class=\"fas fa-concierge-bell\"></i> Services",
                "nav_blog": "<i class=\"fas fa-newspaper\"></i> Blog",
                "nav_contact": "<i class=\"fas fa-phone\"></i> Contact",
                "lang_fr": "Français",
                "lang_ar": "العربية",
                "lang_en": "English",
                "mobile_menu_title": "Menu",
                "mobile_home": "Home",
                "mobile_products": "Products",
                "mobile_services": "Services",
                "mobile_blog": "Blog",
                "mobile_contact": "Contact",
                "mobile_call_us": "<i class=\"fas fa-phone\"></i> Call Us",
                "mobile_whatsapp": "<i class=\"fab fa-whatsapp\"></i> WhatsApp",
                "hero_badge": "Exclusive Collection 2024",
                "hero_title": "Transform Your Space into a Green Oasis",
                "hero_subtitle": "Discover over 500 species of carefully selected plants, expert advice, and personalized service to create the garden of your dreams.",
                "hero_button_explore": "Explore the Shop",
                "hero_button_consult": "Free Consultation",
                "hero_feature_delivery": "Delivery throughout Morocco",
                "hero_feature_guarantee": "30-day return guarantee",
                "hero_feature_support": "Expert support 7/7",
                "toast_language_changed": "Language changed to",
                "products_section_title": "Our Exceptional Products",
                "products_section_subtitle": "An exclusive selection from Plantes Shop, curated for you.",
                "category_trees": "Trees and Large Plants",
                "category_palms": "Palm Trees",
                "category_indoor": "Indoor Plants",
                "category_cactus": "Cactus and Succulents",
                "category_outdoor": "Outdoor Plants",
                "visit_us_social": "Follow us on social media"
            }
        };

        function changeLanguage(lang) {
            if (!TRANSLATIONS[lang] || !CONFIG.languages[lang]) {
                console.warn(`Unsupported language requested: "${lang}". Ignoring.`);
                return;
            }
            state.currentLanguage = lang;
            saveState();
            updateLanguage();
            const toastMessage = `${TRANSLATIONS[lang].toast_language_changed} ${CONFIG.languages[lang]}`;
            showNotification(toastMessage, 'info');
        }

        function updateLanguage() {
            const lang = state.currentLanguage;
            const translations = TRANSLATIONS[lang];

            // Set page direction
            if (lang === 'ar') {
                document.documentElement.setAttribute('dir', 'rtl');
            } else {
                document.documentElement.setAttribute('dir', 'ltr');
            }

            // Update lang attribute
            document.documentElement.setAttribute('lang', lang);

            // Update text content based on data-translate-key
            document.querySelectorAll('[data-translate-key]').forEach(element => {
                const key = element.getAttribute('data-translate-key');
                if (translations[key]) {
                    element.innerHTML = translations[key]; // Use innerHTML to support icons
                }
            });

            // Update language selector display
            const langBtnText = document.querySelector('.language-btn span');
            if (langBtnText) {
                langBtnText.textContent = lang.toUpperCase();
            }

            const mobileLangSelect = document.getElementById('mobile-lang-select');
            if (mobileLangSelect) {
                mobileLangSelect.value = lang;
            }
        }

        // ============================================
        // FONCTIONS UTILITAIRES
        // ============================================
        function formatPrice(price) {
            return `${price.toLocaleString('fr-MA')} ${CONFIG.currency}`;
        }

        function generateStars(rating) {
            const fullStars = Math.floor(rating);
            const halfStar = rating % 1 >= 0.5;
            const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
            
            let stars = '';
            
            for (let i = 0; i < fullStars; i++) stars += '<i class="fas fa-star"></i>';
            if (halfStar) stars += '<i class="fas fa-star-half-alt"></i>';
            for (let i = 0; i < emptyStars; i++) stars += '<i class="far fa-star"></i>';
            
            return stars;
        }

        function getCategoryName(category) {
            const categories = {
                'interior': 'Intérieur',
                'exterior': 'Extérieur',
                'fruit': 'Fruitier',
                'palm': 'Palmier',
                'bonsai': 'Bonsaï',
                'cactus': 'Cactus'
            };
            return categories[category] || category;
        }

        function showNotification(message, type = 'info') {
            const toast = document.getElementById('notificationToast');
            if (!toast) return;
            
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
                <div class="toast-content toast-${typeClass}">
                    <i class="fas ${icon}"></i>
                    <span>${message}</span>
                </div>
            `;
            
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        function smoothScroll(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            let targetElement = null;
            try {
                targetElement = document.querySelector(targetId);
            } catch (err) {
                console.warn(`Invalid anchor selector "${targetId}":`, err);
                return;
            }
            if (targetElement) {
                const header = document.getElementById('header');
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                closeAllModals();
                
                // Mettre à jour le lien actif
                updateActiveNavLink(targetId);
            }
        }

        function updateActiveNavLink(targetId) {
            // Mettre à jour les liens desktop
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === targetId) {
                    link.classList.add('active');
                }
            });
            
            // Mettre à jour les liens mobile
            document.querySelectorAll('.mobile-nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === targetId) {
                    link.classList.add('active');
                }
            });
        }

        function closeAllModals() {
            closeImageModal();
            
            if (state.isMobileMenuOpen) {
                toggleMobileMenu();
            }
        }

        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        function saveState() {
            try {
                localStorage.setItem('plantesShopLanguage', state.currentLanguage);
            } catch (e) {
                console.warn('Unable to persist language preference to localStorage:', e);
            }
        }

        // ============================================
        // ANIMATIONS
        // ============================================
        function startAnimations() {
            // Animation d'entrée pour le contenu hero
            const fadeElements = document.querySelectorAll('.fade-in-up');
            fadeElements.forEach((el, index) => {
                el.style.animationDelay = `${index * 0.2}s`;
            });
        }

        function setupIntersectionObserver() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            });
            
            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                observer.observe(el);
            });
        }

        // ============================================
        // EXPORT DES FONCTIONS GLOBALES
        // ============================================
        window.closeAllModals = closeAllModals;
        window.changeLanguage = changeLanguage;
        window.scrollToTop = scrollToTop;
        window.prevTestimonial = prevTestimonial;
        window.nextTestimonial = nextTestimonial;

        // ============================================
        // ARTICLE MODAL FUNCTIONS
        // ============================================
        function openArticleModal(articleId) {
            const article = ARTICLES.find(a => a.id === articleId);
            if (!article) return;

            const titleEl = document.getElementById('articleModalTitle');
            const body = document.getElementById('articleModalBody');
            const modal = document.getElementById('articleModal');
            const overlay = document.getElementById('modalOverlay');
            if (!titleEl || !body || !modal || !overlay) {
                console.warn('Article modal elements are missing from the DOM.');
                return;
            }

            titleEl.textContent = article.title;
            body.innerHTML = `
                <img src="${article.image}" alt="${article.title}" class="article-modal-image">
                <div class="article-modal-meta">
                    <span><i class="far fa-calendar"></i> ${article.date}</span>
                    <span><i class="far fa-clock"></i> ${article.readTime} lecture</span>
                </div>
                <div class="article-modal-content">
                    ${article.content}
                </div>
            `;
            
            modal.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeArticleModal() {
            const modal = document.getElementById('articleModal');
            const overlay = document.getElementById('modalOverlay');
            if (modal) modal.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        window.openArticleModal = openArticleModal;
        window.closeArticleModal = closeArticleModal;

    
