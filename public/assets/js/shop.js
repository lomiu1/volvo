// Función para filtrar los productos
function filterProducts() {
    const typeCheckboxes = [...document.querySelectorAll('input[name="type"]')];
    let selectedTypes = typeCheckboxes.filter(cb => cb.checked).map(cb => cb.value);

    const selectedPrice = document.querySelector('input[name="price"]:checked')?.value;
    const products = document.querySelectorAll('.coffee-card');

    products.forEach(product => {
        const price = parseFloat(product.querySelector('.price').textContent.replace('€', ''));
        const type = product.querySelector('h3').textContent.toLowerCase();

        let showByType = selectedTypes.length === 0 || selectedTypes.some(t => type.includes(t));

        let showByPrice = true;
        if (selectedPrice) {
            const [min, max] = selectedPrice.split('-').map(n => n === '+' ? Infinity : Number(n));
            showByPrice = price >= min && (max === Infinity || price <= max);
        }

        product.style.display = showByType && showByPrice ? 'flex' : 'none';
    });
}

// Función para ordenar los productos
function sortProducts() {
    const sortSelect = document.querySelector('.sort-select');
    const productsContainer = document.querySelector('.imagen_cafe');
    const products = [...productsContainer.children];

    products.sort((a, b) => {
        const priceA = parseFloat(a.querySelector('.price').textContent.replace('$', ''));
        const priceB = parseFloat(b.querySelector('.price').textContent.replace('$', ''));
        const nameA = a.querySelector('h3').textContent;
        const nameB = b.querySelector('h3').textContent;

        switch (sortSelect.value) {
            case 'price-low':
                return priceA - priceB;
            case 'price-high':
                return priceB - priceA;
            case 'name':
                return nameA.localeCompare(nameB);
            default:
                return 0;
        }
    });

    products.forEach(product => productsContainer.appendChild(product));
}

// Agregar event listeners
document.addEventListener('DOMContentLoaded', () => {
    const filterInputs = document.querySelectorAll('input[name="type"], input[name="price"]');
    filterInputs.forEach(input => input.addEventListener('change', filterProducts));

    const sortSelect = document.querySelector('.sort-select');
    sortSelect.addEventListener('change', sortProducts);

    // Funcionalidad del carrito
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.coffee-card');
            const name = card.querySelector('h3').textContent;
            const price = card.querySelector('.price').textContent;
            alert(`${name} agregado al carrito - ${price}`);
        });
    });
});