let allProducts = [];
let currentPage = 1;
const itemsPerPage = 10; 

const tableBody = document.getElementById('inventory-body');
const itemCount = document.getElementById('item-count');
const pageNumbersContainer = document.getElementById('page-numbers-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const fetchInventory = async () => {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        allProducts = await response.json();
        updateUI();
    } catch (err) {
        tableBody.innerHTML = `<tr><td colspan="5">Error: ${err.message}</td></tr>`;
    }
};

const updateUI = () => {
    const totalPages = Math.ceil(allProducts.length / itemsPerPage);
    
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const currentItems = allProducts.slice(start, end);

    renderTable(currentItems);
    renderPaginationButtons(totalPages);

    const firstItem = start + 1;
    const lastItem = Math.min(end, allProducts.length);
    itemCount.innerText = `Showing ${firstItem}-${lastItem} of ${allProducts.length} products`;
    
    prevBtn.disabled = (currentPage === 1);
    nextBtn.disabled = (currentPage === totalPages);
};

const renderTable = (data) => {
    tableBody.innerHTML = data.map((item, index) => {
        const displayID = ((currentPage - 1) * itemsPerPage) + (index + 1);
        return `
            <tr>
                <td><strong>${displayID}</strong></td>
                <td><img src="${item.image}" class="prod-img"></td>
                <td>${item.title.substring(0, 50)}...</td>
                <td>${item.category}</td>
                <td class="text-right price-cell">$${item.price.toFixed(2)}</td>
            </tr>
        `;
    }).join('');
};

const renderPaginationButtons = (totalPages) => {
    pageNumbersContainer.innerHTML = ''; 
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.innerText = i;
        btn.classList.add('number-btn');
        if (i === currentPage) btn.classList.add('active');

        btn.onclick = () => {
            currentPage = i;
            updateUI();
        };
        pageNumbersContainer.appendChild(btn);
    }
};

prevBtn.onclick = () => { if (currentPage > 1) { currentPage--; updateUI(); } };
nextBtn.onclick = () => { 
    const totalPages = Math.ceil(allProducts.length / itemsPerPage);
    if (currentPage < totalPages) { currentPage++; updateUI(); } 
};

fetchInventory();