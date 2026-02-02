const grid = document.getElementById('product-grid');
const stats = document.getElementById('stats');

const init = async () => {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error("API Connection Failed");
        
        const products = await response.json();
        
        
        stats.innerText = `Displaying ${products.length} Products`;
        
        renderCards(products);
    } catch (err) {
        grid.innerHTML = `<div class="error">Something went wrong: ${err.message}</div>`;
    }
};

const renderCards = (items) => {
    grid.innerHTML = items.map(item => {
    
        const { title, image, price, category, id } = item;
        
        return `
            <article class="product-card">
                <span class="category-tag">${category}</span>
                <div class="image-wrapper">
                    <img src="${image}" alt="${title}" loading="lazy">
                </div>
                <h3>${title.length > 45 ? title.slice(0, 45) + '...' : title}</h3>
                <div class="price-row">
                    <span class="price">$${price}</span>
                    <button class="buy-btn" onclick="alert('Item ${id} added!')">Add</button>
                </div>
            </article>
        `;
    }).join('');
};

init();