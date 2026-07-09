/**
 * Unit tests for assets/js/main.js
 *
 * main.js exposes its internal helpers via a CommonJS export block that is
 * only active under Node (guarded by `typeof module`), so requiring the file
 * gives us the pure helpers plus the DOM-driven functions to exercise with
 * jsdom.
 */

let main;

beforeEach(() => {
    jest.resetModules();
    localStorage.clear();
    document.documentElement.removeAttribute('dir');
    document.documentElement.removeAttribute('lang');
    document.body.innerHTML = '';
    main = require('../assets/js/main.js');
});

describe('configuration data', () => {
    test('CONFIG exposes the expected defaults', () => {
        expect(main.CONFIG.currency).toBe('MAD');
        expect(main.CONFIG.freeShippingThreshold).toBe(500);
        expect(main.CONFIG.defaultLanguage).toBe('fr');
        expect(Object.keys(main.CONFIG.languages)).toEqual(['fr', 'ar', 'en']);
    });

    test('CONTACT_INFO holds the primary contact channels', () => {
        expect(main.CONTACT_INFO.phone).toBe('+212661193752');
        expect(main.CONTACT_INFO.whatsapp).toBe('+212763594862');
        expect(main.CONTACT_INFO.email).toContain('@');
        expect(main.CONTACT_INFO.instagram).toMatch(/^https:\/\//);
        expect(main.CONTACT_INFO.tiktok).toMatch(/^https:\/\//);
        expect(main.CONTACT_INFO.facebook).toMatch(/^https:\/\//);
    });

    test('PRODUCTS contains the olive tree showcase product', () => {
        const olive = main.PRODUCTS.find(p => p.id === 9);
        expect(olive).toBeDefined();
        expect(olive.onDemand).toBe(true);
        expect(Array.isArray(olive.images)).toBe(true);
        expect(olive.images.length).toBeGreaterThan(0);
    });

    test('ARTICLES all have a unique id, title and content', () => {
        const ids = main.ARTICLES.map(a => a.id);
        expect(new Set(ids).size).toBe(ids.length);
        main.ARTICLES.forEach(article => {
            expect(typeof article.title).toBe('string');
            expect(article.title.length).toBeGreaterThan(0);
            expect(typeof article.content).toBe('string');
        });
    });
});

describe('formatPrice', () => {
    test('appends the configured currency', () => {
        expect(main.formatPrice(0)).toBe('0 MAD');
    });

    test('includes the numeric value and currency suffix', () => {
        const result = main.formatPrice(1500);
        expect(result).toMatch(/ MAD$/);
        // strip any locale grouping separators (space, non-breaking space, dot, comma)
        expect(result.replace(/[\s\u00a0\u202f.,]/g, '')).toBe('1500MAD');
    });
});

describe('generateStars', () => {
    const count = (html, cls) => (html.match(new RegExp(cls, 'g')) || []).length;

    test('renders five full stars for a perfect rating', () => {
        const html = main.generateStars(5);
        expect(count(html, 'fa-star"')).toBe(5);
        expect(html).not.toContain('fa-star-half-alt');
        expect(html).not.toContain('far fa-star');
    });

    test('renders a half star when the fraction is >= 0.5', () => {
        const html = main.generateStars(4.5);
        expect(count(html, 'fas fa-star"')).toBe(4);
        expect(count(html, 'fa-star-half-alt')).toBe(1);
        expect(count(html, 'far fa-star')).toBe(0);
    });

    test('rounds down when the fraction is < 0.5', () => {
        const html = main.generateStars(3.2);
        expect(count(html, 'fas fa-star"')).toBe(3);
        expect(count(html, 'fa-star-half-alt')).toBe(0);
        expect(count(html, 'far fa-star')).toBe(2);
    });

    test('always renders exactly five star icons total', () => {
        [0, 1, 2.5, 3.7, 4.9, 5].forEach(rating => {
            const html = main.generateStars(rating);
            const total = count(html, 'fa-star');
            expect(total).toBe(5);
        });
    });
});

describe('getCategoryName', () => {
    test('maps known category keys to their French labels', () => {
        expect(main.getCategoryName('interior')).toBe('Intérieur');
        expect(main.getCategoryName('exterior')).toBe('Extérieur');
        expect(main.getCategoryName('cactus')).toBe('Cactus');
    });

    test('returns the original value for an unknown category', () => {
        expect(main.getCategoryName('unknown-cat')).toBe('unknown-cat');
    });
});

describe('isValidEmail', () => {
    test.each([
        'user@example.com',
        'a.b-c@sub.domain.co',
        'contact.plantes.shop@gmail.com'
    ])('accepts valid address %s', email => {
        expect(main.isValidEmail(email)).toBe(true);
    });

    test.each([
        'plainaddress',
        'missing@domain',
        '@no-local.com',
        'spaces in@email.com',
        'two@@at.com',
        ''
    ])('rejects invalid address %s', email => {
        expect(main.isValidEmail(email)).toBe(false);
    });
});

describe('TRANSLATIONS', () => {
    test('exposes the three supported languages', () => {
        expect(Object.keys(main.TRANSLATIONS).sort()).toEqual(['ar', 'en', 'fr']);
    });

    test('every language defines the same set of keys', () => {
        const frKeys = Object.keys(main.TRANSLATIONS.fr).sort();
        expect(Object.keys(main.TRANSLATIONS.ar).sort()).toEqual(frKeys);
        expect(Object.keys(main.TRANSLATIONS.en).sort()).toEqual(frKeys);
    });

    test('no translation value is empty', () => {
        Object.values(main.TRANSLATIONS).forEach(dict => {
            Object.values(dict).forEach(value => {
                expect(typeof value).toBe('string');
                expect(value.length).toBeGreaterThan(0);
            });
        });
    });
});

describe('showNotification', () => {
    test('is a no-op when the toast element is absent', () => {
        expect(() => main.showNotification('hello')).not.toThrow();
    });

    test('renders the message and success styling into the toast', () => {
        document.body.innerHTML = '<div id="notificationToast"></div>';
        main.showNotification('Saved!', 'success');
        const toast = document.getElementById('notificationToast');
        expect(toast.classList.contains('show')).toBe(true);
        expect(toast.innerHTML).toContain('Saved!');
        expect(toast.innerHTML).toContain('toast-success');
        expect(toast.innerHTML).toContain('fa-check-circle');
    });

    test('falls back to info styling for an unknown type', () => {
        document.body.innerHTML = '<div id="notificationToast"></div>';
        main.showNotification('Note', 'nonsense');
        const toast = document.getElementById('notificationToast');
        expect(toast.innerHTML).toContain('toast-info');
        expect(toast.innerHTML).toContain('fa-info-circle');
    });
});

describe('updateLanguage', () => {
    test('sets RTL direction and lang attribute for Arabic', () => {
        document.body.innerHTML = '<h1 data-translate-key="hero_title"></h1>';
        main.state.currentLanguage = 'ar';
        main.updateLanguage();
        expect(document.documentElement.getAttribute('dir')).toBe('rtl');
        expect(document.documentElement.getAttribute('lang')).toBe('ar');
        expect(document.querySelector('h1').innerHTML)
            .toBe(main.TRANSLATIONS.ar.hero_title);
    });

    test('sets LTR direction for non-Arabic languages', () => {
        document.body.innerHTML = '<a data-translate-key="nav_home"></a>';
        main.state.currentLanguage = 'en';
        main.updateLanguage();
        expect(document.documentElement.getAttribute('dir')).toBe('ltr');
        expect(document.documentElement.getAttribute('lang')).toBe('en');
        expect(document.querySelector('a').innerHTML)
            .toBe(main.TRANSLATIONS.en.nav_home);
    });

    test('updates the desktop language button label', () => {
        document.body.innerHTML =
            '<div class="language-btn"><span>FR</span></div>';
        main.state.currentLanguage = 'en';
        main.updateLanguage();
        expect(document.querySelector('.language-btn span').textContent)
            .toBe('EN');
    });
});

describe('changeLanguage', () => {
    test('persists the language and updates document state', () => {
        document.body.innerHTML =
            '<div id="notificationToast"></div>' +
            '<span data-translate-key="lang_en"></span>';
        main.changeLanguage('en');
        expect(main.state.currentLanguage).toBe('en');
        expect(localStorage.getItem('plantesShopLanguage')).toBe('en');
        expect(document.documentElement.getAttribute('lang')).toBe('en');
        // a toast confirming the change is shown
        expect(document.getElementById('notificationToast').innerHTML)
            .toContain(main.TRANSLATIONS.en.toast_language_changed);
    });
});

describe('updateContactInfo', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <a data-phone-link="true"></a>
            <a data-whatsapp-link="true"></a>
            <a data-email-link="true"></a>
            <a data-instagram-link="true"></a>
            <a data-tiktok-link="true"></a>
            <a data-facebook-link="true"></a>
            <span data-phone-text="true"></span>
            <span data-whatsapp-text="true"></span>
            <span data-email-text="true"></span>
        `;
        main.updateContactInfo();
    });

    test('builds tel/mailto/wa.me links from CONTACT_INFO', () => {
        expect(document.querySelector('[data-phone-link]').getAttribute('href'))
            .toBe('tel:+212661193752');
        expect(document.querySelector('[data-email-link]').getAttribute('href'))
            .toBe('mailto:' + main.CONTACT_INFO.email);
        expect(document.querySelector('[data-whatsapp-link]').getAttribute('href'))
            .toBe('https://wa.me/212763594862');
    });

    test('wires social links directly from CONTACT_INFO', () => {
        expect(document.querySelector('[data-instagram-link]').getAttribute('href'))
            .toBe(main.CONTACT_INFO.instagram);
        expect(document.querySelector('[data-tiktok-link]').getAttribute('href'))
            .toBe(main.CONTACT_INFO.tiktok);
        expect(document.querySelector('[data-facebook-link]').getAttribute('href'))
            .toBe(main.CONTACT_INFO.facebook);
    });

    test('fills in the contact text placeholders', () => {
        expect(document.querySelector('[data-phone-text]').textContent)
            .toBe(main.CONTACT_INFO.phone);
        expect(document.querySelector('[data-whatsapp-text]').textContent)
            .toBe(main.CONTACT_INFO.whatsapp);
        expect(document.querySelector('[data-email-text]').textContent)
            .toBe(main.CONTACT_INFO.email);
    });
});

describe('initializeOliveShowcase', () => {
    test('renders a thumbnail per product image into the gallery', () => {
        document.body.innerHTML = '<div id="oliveThumbnails"></div>';
        main.initializeOliveShowcase();
        const thumbs = document.querySelectorAll('#oliveThumbnails .gallery-thumbnail');
        const olive = main.PRODUCTS.find(p => p.id === 9);
        expect(thumbs.length).toBe(olive.images.length);
        expect(thumbs[0].tagName).toBe('IMG');
        expect(thumbs[0].getAttribute('src')).toBe(olive.images[0]);
    });

    test('is a no-op when the gallery container is missing', () => {
        expect(() => main.initializeOliveShowcase()).not.toThrow();
    });
});

describe('article modal', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div id="modalOverlay"></div>
            <div id="articleModal">
                <div id="articleModalTitle"></div>
                <div id="articleModalBody"></div>
            </div>
        `;
    });

    test('openArticleModal populates and activates the modal', () => {
        const article = main.ARTICLES[0];
        main.openArticleModal(article.id);
        expect(document.getElementById('articleModalTitle').textContent)
            .toBe(article.title);
        expect(document.getElementById('articleModalBody').innerHTML)
            .toContain(article.image);
        expect(document.getElementById('articleModal').classList.contains('active'))
            .toBe(true);
        expect(document.getElementById('modalOverlay').classList.contains('active'))
            .toBe(true);
    });

    test('openArticleModal ignores an unknown article id', () => {
        main.openArticleModal(99999);
        expect(document.getElementById('articleModal').classList.contains('active'))
            .toBe(false);
    });

    test('closeArticleModal deactivates the modal', () => {
        main.openArticleModal(main.ARTICLES[0].id);
        main.closeArticleModal();
        expect(document.getElementById('articleModal').classList.contains('active'))
            .toBe(false);
        expect(document.getElementById('modalOverlay').classList.contains('active'))
            .toBe(false);
    });
});
