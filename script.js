// Application State
let products = [];
let editingProductId = null;
const STORAGE_KEY = 'logistics_products';
const LOW_STOCK_THRESHOLD = 10;

// Initialize the application
function init() {
    loadFromLocalStorage();
    renderDashboard();
    renderProductTable(products);
    populateCategoryFilter();
    setupEventListeners();
}

// LocalStorage Functions
function saveToLocalStorage(productsArray) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productsArray));
}

function loadFromLocalStorage() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        products = JSON.parse(stored);
    } else {
        // Initialize with sample products for demonstration
        products = [
            { id: 1, name: 'Laptop Dell XPS 13', category: 'Electronics', quantity: 25 },
            { id: 2, name: 'Wireless Mouse', category: 'Electronics', quantity: 5 },
            { id: 3, name: 'Mechanical Keyboard', category: 'Electronics', quantity: 0 },
            { id: 4, name: 'Cotton T-Shirt', category: 'Clothing', quantity: 50 },
            { id: 5, name: 'Jeans Blue', category: 'Clothing', quantity: 8 },
            { id: 6, name: 'Running Shoes', category: 'Sports', quantity: 3 },
            { id: 7, name: 'Coffee Beans', category: 'Food & Beverages', quantity: 30 },
            { id: 8, name: 'Green Tea', category: 'Food & Beverages', quantity: 0 },
            { id: 9, name: 'JavaScript Guide Book', category: 'Books', quantity: 15 },
            { id: 10, name: 'Garden Tools Set', category: 'Home & Garden', quantity: 12 },
            { id: 11, name: 'Action Figure', category: 'Toys', quantity: 7 },
            { id: 12, name: 'Yoga Mat', category: 'Sports', quantity: 22 }
        ];
        saveToLocalStorage(products);
    }
}

// Stock Status Functions
function getStockStatus(quantity) {
    if (quantity === 0) {
        return 'out-of-stock';
    } else if (quantity < LOW_STOCK_THRESHOLD) {
        return 'low-stock';
    } else {
        return 'in-stock';
    }
}

function isLowStock(quantity) {
    return quantity > 0 && quantity < LOW_STOCK_THRESHOLD;
}

function getStockStatusLabel(status) {
    const labels = {
        'in-stock': 'In Stock',
        'low-stock': 'Low Stock',
        'out-of-stock': 'Out of Stock'
    };
    return labels[status] || status;
}

// CRUD Operations
function addProduct(name, category, quantity) {
    const newProduct = {
        id: Date.now(),
        name: name.trim(),
        category: category,
        quantity: parseInt(quantity)
    };
    products.push(newProduct);
    saveToLocalStorage(products);
    renderDashboard();
    renderProductTable(products);
    clearForm();
}

function updateProduct(id, name, category, quantity) {
    const productIndex = products.findIndex(p => p.id === id);
    if (productIndex !== -1) {
        products[productIndex] = {
            id: id,
            name: name.trim(),
            category: category,
            quantity: parseInt(quantity)
        };
        saveToLocalStorage(products);
        renderDashboard();
        renderProductTable(products);
        clearForm();
        editingProductId = null;
    }
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== id);
        saveToLocalStorage(products);
        renderDashboard();
        renderProductTable(products);
        // Reapply filters after deletion
        handleSearchAndFilter();
    }
}

function getProductById(id) {
    return products.find(p => p.id === id);
}

// Display Functions
function renderDashboard() {
    const totalProducts = products.length;
    const lowStockCount = products.filter(p => isLowStock(p.quantity)).length;
    const outOfStockCount = products.filter(p => p.quantity === 0).length;

    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('lowStockCount').textContent = lowStockCount;
    document.getElementById('outOfStockCount').textContent = outOfStockCount;
}

function renderStockStatus(quantity) {
    const status = getStockStatus(quantity);
    const statusLabel = getStockStatusLabel(status);
    const emoji = status === 'in-stock' ? '🟢' : status === 'low-stock' ? '🟡' : '🔴';
    
    let html = `<span class="stock-status ${status}">${emoji} ${statusLabel}</span>`;
    
    if (isLowStock(quantity)) {
        html += `<span class="reorder-badge">Reorder Needed</span>`;
    }
    
    return html;
}

function renderProductTable(productsToRender) {
    const tbody = document.getElementById('productsTableBody');
    
    if (productsToRender.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-message">No products found. Add your first product above!</td></tr>';
        return;
    }
    
    tbody.innerHTML = productsToRender.map(product => `
        <tr>
            <td><strong>${escapeHtml(product.name)}</strong></td>
            <td>${escapeHtml(product.category)}</td>
            <td><strong>${product.quantity}</strong></td>
            <td>${renderStockStatus(product.quantity)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-edit" onclick="editProduct(${product.id})">Edit</button>
                    <button class="btn btn-delete" onclick="deleteProduct(${product.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function populateCategoryFilter() {
    const categoryFilter = document.getElementById('categoryFilter');
    const categories = [...new Set(products.map(p => p.category))].sort();
    
    // Keep "All Categories" option and add unique categories
    const existingOptions = categoryFilter.querySelector('option[value=""]');
    categoryFilter.innerHTML = '';
    categoryFilter.appendChild(existingOptions);
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

function clearForm() {
    document.getElementById('productForm').reset();
    document.getElementById('formTitle').textContent = 'Add New Product';
    document.getElementById('submitBtn').textContent = 'Add Product';
    document.getElementById('cancelBtn').style.display = 'none';
    editingProductId = null;
}

// Search and Filter Functions
function filterProducts(productsArray, searchTerm, categoryFilter, statusFilter) {
    return productsArray.filter(product => {
        // Search filter
        const matchesSearch = searchTerm === '' || 
            product.name.toLowerCase().includes(searchTerm.toLowerCase());
        
        // Category filter
        const matchesCategory = categoryFilter === '' || 
            product.category === categoryFilter;
        
        // Status filter
        let matchesStatus = true;
        if (statusFilter !== '') {
            const productStatus = getStockStatus(product.quantity);
            matchesStatus = productStatus === statusFilter;
        }
        
        return matchesSearch && matchesCategory && matchesStatus;
    });
}

function handleSearchAndFilter() {
    const searchTerm = document.getElementById('searchInput').value;
    const categoryFilter = document.getElementById('categoryFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    const filteredProducts = filterProducts(products, searchTerm, categoryFilter, statusFilter);
    renderProductTable(filteredProducts);
}

// Event Handlers
function setupEventListeners() {
    // Form submission
    document.getElementById('productForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('productName').value;
        const category = document.getElementById('productCategory').value;
        const quantity = document.getElementById('productQuantity').value;
        
        if (!name || !category || quantity === '') {
            alert('Please fill in all fields');
            return;
        }
        
        if (editingProductId !== null) {
            updateProduct(editingProductId, name, category, quantity);
        } else {
            addProduct(name, category, quantity);
            populateCategoryFilter();
        }
    });
    
    // Cancel button
    document.getElementById('cancelBtn').addEventListener('click', function() {
        clearForm();
    });
    
    // Search input
    document.getElementById('searchInput').addEventListener('input', handleSearchAndFilter);
    
    // Category filter
    document.getElementById('categoryFilter').addEventListener('change', function() {
        handleSearchAndFilter();
    });
    
    // Status filter
    document.getElementById('statusFilter').addEventListener('change', function() {
        handleSearchAndFilter();
    });
}

function editProduct(id) {
    const product = getProductById(id);
    if (product) {
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productQuantity').value = product.quantity;
        document.getElementById('formTitle').textContent = 'Edit Product';
        document.getElementById('submitBtn').textContent = 'Update Product';
        document.getElementById('cancelBtn').style.display = 'inline-block';
        editingProductId = id;
        
        // Scroll to form
        document.querySelector('.product-form-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize the app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

