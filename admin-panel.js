// Check if logged in
if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
    window.location.href = 'admin.html';
}

// Logout function
function logout() {
    sessionStorage.removeItem('adminLoggedIn');
    window.location.href = 'admin.html';
}

// Tab switching
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName + 'Tab').classList.add('active');
    event.target.classList.add('active');
}

// Menu Items Management
let editingItemId = null;
let currentItemImage = '';

// Helper function to convert image file to base64
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function loadMenuItemsList() {
    const menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];
    const menuItemsList = document.getElementById('menuItemsList');

    menuItemsList.innerHTML = '';

    menuItems.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        itemCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-card-content">
                <h4>${item.name}</h4>
                <p>Price: Ks ${item.price.toLocaleString()}</p>
                <p style="color: #666; font-size: 14px;">Category: ${item.category || 'N/A'}</p>
                <div class="item-actions">
                    <button class="btn-edit" onclick="editMenuItem(${item.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteMenuItem(${item.id})">Delete</button>
                </div>
            </div>
        `;
        menuItemsList.appendChild(itemCard);
    });
}

function showAddItemForm() {
    const modal = document.getElementById('addItemModal');
    const modalTitle = document.getElementById('modalTitle');
    const submitBtn = document.querySelector('#menuItemForm button[type="submit"]');
    const imageHelpText = document.getElementById('imageHelpText');
    
    modal.classList.add('active');
    modalTitle.textContent = 'Add New Menu Item';
    submitBtn.textContent = 'Save New Menu';
    
    editingItemId = null;
    currentItemImage = '';
    document.getElementById('menuItemForm').reset();
    document.getElementById('itemImagePreview').innerHTML = '';
    
    // Make image required for new items
    document.getElementById('itemImage').required = true;
    
    // Hide help text for new items
    if (imageHelpText) {
        imageHelpText.style.display = 'none';
    }
    
    // Clear description
    document.getElementById('itemDescription').value = '';
}

function hideAddItemForm() {
    const modal = document.getElementById('addItemModal');
    modal.classList.remove('active');
    
    editingItemId = null;
    currentItemImage = '';
    document.getElementById('menuItemForm').reset();
    document.getElementById('itemImagePreview').innerHTML = '';
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('addItemModal');
    if (e.target === modal) {
        hideAddItemForm();
    }
});

function editMenuItem(id) {
    const menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];
    const item = menuItems.find(i => i.id === id);

    if (item) {
        const modal = document.getElementById('addItemModal');
        const modalTitle = document.getElementById('modalTitle');
        const submitBtn = document.querySelector('#menuItemForm button[type="submit"]');
        const imageHelpText = document.getElementById('imageHelpText');
        
        modal.classList.add('active');
        modalTitle.textContent = 'Edit Menu Item';
        submitBtn.textContent = 'Update Menu';
        
        editingItemId = id;
        currentItemImage = item.image;
        document.getElementById('itemName').value = item.name;
        document.getElementById('itemPrice').value = item.price;
        document.getElementById('itemCategory').value = item.category || '';
        document.getElementById('itemDescription').value = item.description || '';

        // Show current image preview
        const preview = document.getElementById('itemImagePreview');
        preview.innerHTML = `<img src="${item.image}" alt="Current image">`;
        
        // Image not required for editing
        document.getElementById('itemImage').required = false;
        
        // Show help text for editing
        if (imageHelpText) {
            imageHelpText.style.display = 'block';
        }
    }
}

function deleteMenuItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        let menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];
        menuItems = menuItems.filter(item => item.id !== id);
        localStorage.setItem('menuItems', JSON.stringify(menuItems));
        loadMenuItemsList();
    }
}

document.getElementById('menuItemForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('itemName').value;
    const price = parseInt(document.getElementById('itemPrice').value);
    const category = document.getElementById('itemCategory').value;
    const description = document.getElementById('itemDescription').value;
    const imageFile = document.getElementById('itemImage').files[0];

    if (!category) {
        alert('Please select a category!');
        return;
    }

    let image = currentItemImage;

    // Convert image file to base64 if a new file was selected
    if (imageFile) {
        try {
            image = await fileToBase64(imageFile);
        } catch (error) {
            alert('Error uploading image. Please try again.');
            return;
        }
    }

    if (!image) {
        alert('Please select an image!');
        return;
    }

    let menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];

    if (editingItemId) {
        // Edit existing item
        const index = menuItems.findIndex(item => item.id === editingItemId);
        if (index !== -1) {
            menuItems[index] = {
                id: editingItemId,
                name,
                price,
                category,
                description,
                image
            };
        }
        alert('Menu item updated successfully!');
    } else {
        // Add new item
        const newId = menuItems.length > 0 ? Math.max(...menuItems.map(i => i.id)) + 1 : 1;
        menuItems.push({
            id: newId,
            name,
            price,
            category,
            description,
            image
        });
        alert('New menu item saved successfully!');
    }

    localStorage.setItem('menuItems', JSON.stringify(menuItems));
    loadMenuItemsList();
    hideAddItemForm();
});

// Header Content Management
function loadHeaderForm() {
    const headerContent = localStorage.getItem('headerContent') || '';
    const headerColor = localStorage.getItem('headerBackgroundColor') || '#8b7355';
    
    document.getElementById('headerContent').value = headerContent;
    document.getElementById('headerBackgroundColor').value = headerColor;
}

document.getElementById('headerForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const headerContent = document.getElementById('headerContent').value;
    const headerColor = document.getElementById('headerBackgroundColor').value;
    
    localStorage.setItem('headerContent', headerContent);
    localStorage.setItem('headerBackgroundColor', headerColor);

    alert('Header content updated successfully!');
});

// Logo & Banner Management
function loadLogoForm() {
    const logoSettings = JSON.parse(localStorage.getItem('logoSettings')) || {};
    const bannerImage = localStorage.getItem('bannerImage') || '';
    const navColors = JSON.parse(localStorage.getItem('navColors')) || {};

    // Show current logo image if exists
    if (logoSettings.imageUrl) {
        document.getElementById('logoImagePreview').innerHTML = `<img src="${logoSettings.imageUrl}" alt="Current logo">`;
    } else {
        document.getElementById('logoImagePreview').innerHTML = '';
    }

    // Show current banner image if exists
    if (bannerImage) {
        document.getElementById('bannerImagePreview').innerHTML = `<img src="${bannerImage}" alt="Current banner">`;
    } else {
        document.getElementById('bannerImagePreview').innerHTML = '';
    }

    document.getElementById('logoBackgroundColor').value = logoSettings.backgroundColor || '#d4a574';
    
    // Load navigation colors
    document.getElementById('categoriesButtonColor').value = navColors.categoriesButton || '#666';
    document.getElementById('searchButtonColor').value = navColors.searchButton || '#666';
    document.getElementById('categoryHeaderColor').value = navColors.categoryHeader || '#666';
}

document.getElementById('logoForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const logoImageFile = document.getElementById('logoImageFile').files[0];
    const bannerImageFile = document.getElementById('bannerImageFile').files[0];

    const currentLogoSettings = JSON.parse(localStorage.getItem('logoSettings')) || {};
    const currentBannerImage = localStorage.getItem('bannerImage') || '';

    let logoImageUrl = currentLogoSettings.imageUrl || '';
    let bannerImageUrl = currentBannerImage;

    // Convert logo image to base64 if selected
    if (logoImageFile) {
        try {
            logoImageUrl = await fileToBase64(logoImageFile);
        } catch (error) {
            alert('Error uploading logo image. Please try again.');
            return;
        }
    }

    // Convert banner image to base64 if selected
    if (bannerImageFile) {
        try {
            bannerImageUrl = await fileToBase64(bannerImageFile);
        } catch (error) {
            alert('Error uploading banner image. Please try again.');
            return;
        }
    }

    const logoSettings = {
        imageUrl: logoImageUrl,
        text: '',
        backgroundColor: document.getElementById('logoBackgroundColor').value
    };
    
    // Save navigation colors
    const navColors = {
        categoriesButton: document.getElementById('categoriesButtonColor').value,
        searchButton: document.getElementById('searchButtonColor').value,
        categoryHeader: document.getElementById('categoryHeaderColor').value
    };

    localStorage.setItem('logoSettings', JSON.stringify(logoSettings));
    localStorage.setItem('bannerImage', bannerImageUrl);
    localStorage.setItem('navColors', JSON.stringify(navColors));

    alert('Logo, banner, and colors updated successfully!');
    loadLogoForm();
});

// Password Management
document.getElementById('passwordForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const messageEl = document.getElementById('passwordMessage');

    const storedPassword = localStorage.getItem('adminPassword') || 'admin123';

    if (currentPassword !== storedPassword) {
        messageEl.textContent = 'Current password is incorrect!';
        messageEl.className = 'message error';
        return;
    }

    if (newPassword !== confirmPassword) {
        messageEl.textContent = 'New passwords do not match!';
        messageEl.className = 'message error';
        return;
    }

    if (newPassword.length < 6) {
        messageEl.textContent = 'Password must be at least 6 characters long!';
        messageEl.className = 'message error';
        return;
    }

    localStorage.setItem('adminPassword', newPassword);
    messageEl.textContent = 'Password changed successfully!';
    messageEl.className = 'message success';

    document.getElementById('passwordForm').reset();

    setTimeout(() => {
        messageEl.textContent = '';
        messageEl.className = 'message';
    }, 3000);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadMenuItemsList();
    loadCategoriesList();
    loadHeaderForm();
    loadLogoForm();
});


// Categories Management
let editingCategoryId = null;

function loadCategoriesList() {
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    const categoriesList = document.getElementById('categoriesList');

    categoriesList.innerHTML = '';

    categories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'item-card';
        categoryCard.innerHTML = `
            <div class="item-card-content">
                <h4>${category.name}</h4>
                <div class="item-actions">
                    <button class="btn-edit" onclick="editCategory(${category.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteCategory(${category.id})">Delete</button>
                </div>
            </div>
        `;
        categoriesList.appendChild(categoryCard);
    });

    // Update category dropdown in menu item form
    updateCategoryDropdown();
}

function updateCategoryDropdown() {
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    const categorySelect = document.getElementById('itemCategory');
    
    // Save current value
    const currentValue = categorySelect.value;
    
    // Clear and rebuild options
    categorySelect.innerHTML = '<option value="">Select Category</option>';
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.name;
        option.textContent = category.name;
        categorySelect.appendChild(option);
    });
    
    // Restore value if it still exists
    if (currentValue && categories.find(c => c.name === currentValue)) {
        categorySelect.value = currentValue;
    }
}

function showAddCategoryForm() {
    const modal = document.getElementById('addCategoryModal');
    const modalTitle = document.getElementById('categoryModalTitle');
    const submitBtn = document.querySelector('#categoryForm button[type="submit"]');
    
    modal.classList.add('active');
    modalTitle.textContent = 'Add New Category';
    submitBtn.textContent = 'Save New Category';
    
    editingCategoryId = null;
    document.getElementById('categoryForm').reset();
}

function hideAddCategoryForm() {
    const modal = document.getElementById('addCategoryModal');
    modal.classList.remove('active');
    
    editingCategoryId = null;
    document.getElementById('categoryForm').reset();
}

// Close category modal when clicking outside
window.addEventListener('click', function(e) {
    const categoryModal = document.getElementById('addCategoryModal');
    if (e.target === categoryModal) {
        hideAddCategoryForm();
    }
});

function editCategory(id) {
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    const category = categories.find(c => c.id === id);

    if (category) {
        const modal = document.getElementById('addCategoryModal');
        const modalTitle = document.getElementById('categoryModalTitle');
        const submitBtn = document.querySelector('#categoryForm button[type="submit"]');
        
        modal.classList.add('active');
        modalTitle.textContent = 'Edit Category';
        submitBtn.textContent = 'Update Category';
        
        editingCategoryId = id;
        document.getElementById('categoryName').value = category.name;
    }
}

function deleteCategory(id) {
    if (confirm('Are you sure you want to delete this category? Menu items in this category will not be deleted.')) {
        let categories = JSON.parse(localStorage.getItem('categories')) || [];
        categories = categories.filter(category => category.id !== id);
        localStorage.setItem('categories', JSON.stringify(categories));
        loadCategoriesList();
    }
}

document.getElementById('categoryForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('categoryName').value.trim();

    if (!name) {
        alert('Please enter a category name!');
        return;
    }

    let categories = JSON.parse(localStorage.getItem('categories')) || [];

    if (editingCategoryId) {
        // Edit existing category
        const index = categories.findIndex(cat => cat.id === editingCategoryId);
        if (index !== -1) {
            const oldName = categories[index].name;
            categories[index].name = name;
            
            // Update all menu items with this category
            let menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];
            menuItems.forEach(item => {
                if (item.category === oldName) {
                    item.category = name;
                }
            });
            localStorage.setItem('menuItems', JSON.stringify(menuItems));
        }
        alert('Category updated successfully!');
    } else {
        // Add new category
        const newId = categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1;
        categories.push({
            id: newId,
            name: name
        });
        alert('New category saved successfully!');
    }

    localStorage.setItem('categories', JSON.stringify(categories));
    loadCategoriesList();
    hideAddCategoryForm();
});
