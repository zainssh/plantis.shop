/**
 * Unit tests for assets/js/product-page.js
 *
 * The module wires everything up inside a DOMContentLoaded handler, so each
 * test builds the required DOM first and then dispatches the event to run the
 * setup code against that markup.
 */

require('../assets/js/product-page.js');

function bootWith(html) {
    document.body.innerHTML = html;
    document.dispatchEvent(new Event('DOMContentLoaded'));
}

const PRODUCT_DOM = `
    <img id="mainProductImage" src="original.jpg" alt="Original">
    <div class="thumbnail-strip">
        <img src="a.jpg" alt="View A" class="active">
        <img src="b.jpg" alt="View B">
    </div>
    <div class="faq-item">
        <div class="faq-question">Question ?</div>
    </div>
`;

describe('changeMainImage', () => {
    test('is exposed on window after DOMContentLoaded', () => {
        bootWith(PRODUCT_DOM);
        expect(typeof window.changeMainImage).toBe('function');
    });

    test('swaps the main image src and alt', () => {
        bootWith(PRODUCT_DOM);
        window.changeMainImage('new.jpg', 'New view');
        const main = document.getElementById('mainProductImage');
        expect(main.getAttribute('src')).toBe('new.jpg');
        expect(main.alt).toBe('New view');
    });
});

describe('thumbnail interaction', () => {
    test('clicking a thumbnail moves the active class and updates the main image', () => {
        bootWith(PRODUCT_DOM);
        const thumbs = document.querySelectorAll('.thumbnail-strip img');
        thumbs[1].click();

        expect(thumbs[0].classList.contains('active')).toBe(false);
        expect(thumbs[1].classList.contains('active')).toBe(true);

        const main = document.getElementById('mainProductImage');
        expect(main.getAttribute('src')).toContain('b.jpg');
        expect(main.alt).toBe('View B');
    });
});

describe('FAQ toggle', () => {
    test('clicking a question toggles the active class on its item', () => {
        bootWith(PRODUCT_DOM);
        const question = document.querySelector('.faq-question');
        const item = document.querySelector('.faq-item');

        expect(item.classList.contains('active')).toBe(false);
        question.click();
        expect(item.classList.contains('active')).toBe(true);
        question.click();
        expect(item.classList.contains('active')).toBe(false);
    });
});
