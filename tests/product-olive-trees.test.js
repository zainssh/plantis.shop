/**
 * Unit tests for assets/js/product-olive-trees.js
 *
 * As with the other product script, the behaviour is wired up in a
 * DOMContentLoaded handler. The handler eagerly binds a click listener to the
 * #requestCatalog element, so the DOM must contain it before we dispatch.
 */

require('../assets/js/product-olive-trees.js');

function bootWith(html) {
    document.body.innerHTML = html;
    document.dispatchEvent(new Event('DOMContentLoaded'));
}

const OLIVE_DOM = `
    <img id="mainOliveImage" src="original.jpg" alt="Original">
    <div class="thumbnail-strip">
        <img src="a.jpg" alt="View A" class="active">
        <img src="b.jpg" alt="View B">
    </div>
    <div class="faq-item">
        <div class="faq-question">Question ?</div>
    </div>
    <div id="stickyBar"></div>
    <button id="requestCatalog">Catalogue</button>
    <div id="notificationToast"></div>
`;

describe('changeMainImage', () => {
    test('swaps the main olive image src and alt', () => {
        bootWith(OLIVE_DOM);
        window.changeMainImage('new.jpg', 'New view');
        const main = document.getElementById('mainOliveImage');
        expect(main.getAttribute('src')).toBe('new.jpg');
        expect(main.alt).toBe('New view');
    });
});

describe('thumbnail interaction', () => {
    test('clicking a thumbnail moves the active class and updates the main image', () => {
        bootWith(OLIVE_DOM);
        const thumbs = document.querySelectorAll('.thumbnail-strip img');
        thumbs[1].click();

        expect(thumbs[0].classList.contains('active')).toBe(false);
        expect(thumbs[1].classList.contains('active')).toBe(true);

        const main = document.getElementById('mainOliveImage');
        expect(main.getAttribute('src')).toContain('b.jpg');
        expect(main.alt).toBe('View B');
    });
});

describe('FAQ toggle', () => {
    test('clicking a question toggles the active class on its item', () => {
        bootWith(OLIVE_DOM);
        const question = document.querySelector('.faq-question');
        const item = document.querySelector('.faq-item');

        expect(item.classList.contains('active')).toBe(false);
        question.click();
        expect(item.classList.contains('active')).toBe(true);
    });
});

describe('sticky bar on scroll', () => {
    test('becomes visible after scrolling past the threshold', () => {
        bootWith(OLIVE_DOM);
        const stickyBar = document.getElementById('stickyBar');

        window.scrollY = 600;
        window.dispatchEvent(new Event('scroll'));
        expect(stickyBar.style.display).toBe('block');
    });
});

describe('request catalog', () => {
    afterEach(() => {
        window.prompt.mockRestore && window.prompt.mockRestore();
    });

    test('confirms delivery when a valid email is entered', () => {
        bootWith(OLIVE_DOM);
        window.prompt = jest.fn(() => 'buyer@example.com');
        document.getElementById('requestCatalog').click();

        const toast = document.getElementById('notificationToast');
        expect(toast.innerHTML).toContain('buyer@example.com');
        expect(toast.innerHTML).toContain('toast-success');
    });

    test('shows an error when the email is invalid', () => {
        bootWith(OLIVE_DOM);
        window.prompt = jest.fn(() => 'not-an-email');
        document.getElementById('requestCatalog').click();

        const toast = document.getElementById('notificationToast');
        expect(toast.innerHTML).toContain('toast-error');
    });

    test('does nothing when the prompt is cancelled', () => {
        bootWith(OLIVE_DOM);
        window.prompt = jest.fn(() => null);
        document.getElementById('requestCatalog').click();

        const toast = document.getElementById('notificationToast');
        expect(toast.innerHTML.trim()).toBe('');
    });
});
