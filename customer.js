// Initialize default data if not exists
function initializeData() {
    if (!localStorage.getItem('adminPassword')) {
        localStorage.setItem('adminPassword', 'admin123');
    }

    if (!localStorage.getItem('menuItems')) {
        const defaultMenuItems = [
            {
                id: 1,
                name: 'သုံးထပ်သားပေါင်းအောက်ကုသီ',
                price: 7000,
                image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400'
            },
            {
                id: 2,
                name: 'ဝက်နှိပ်ဆေါင်းအောက်ကုသီ',
                price: 7000,
                image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400'
            },
            {
                id: 3,
                name: 'အဆုတ်ဆေါက်ကုသီ',
                price: 7000,
                image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400'
            },
            {
                id: 4,
                name: 'ဝက်ကွက်သားကင်အောက်ကုသီ',
                price: 7000,
                image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400'
            },
            {
                id: 5,
                name: 'ဝက်ခွံထောက်ဆေါက်ကုသီ',
                price: 7000,
                image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400'
            },
            {
                id: 6,
                name: 'ကြက်ဆောင်းအောက်ကုသီ',
                price: 7000,
                image: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=400'
            }
        ];
        localStorage.setItem('menuItems', JSON.stringify(defaultMenuItems));
    }

    if (!localStorage.getItem('categories')) {
        const defaultCategories = [
            { id: 1, name: 'ဆေါက်ဆွဲမျာ်း' },
            { id: 2, name: 'အစားအစာ' },
            { id: 3, name: 'အရည်တိုက်' }
        ];
        localStorage.setItem('categories', JSON.stringify(defaultCategories));
    }

    if (!localStorage.getItem('headerContent')) {
        const defaultHeader = `ရခိုးလေး-လားမြို့လမ်းကြောင်း Hotel လမ်းဆက်ဝဲရဲ့
နံနက်ထမင်းစေ့ရပ်ချိုသီးသော့ ချောချဲစိမ်းရွက်ကြက်ကော်
ပြင်ဆင်ထုပ် ၁ ရခိုးလေးတိုင်းထောသောကြီ
0978143371, 09943186837
ဖိုင်းဝိုင်း (မနက် (၈) နာရီ မှ နေလည် (၃) နာရီ
အထ)`;
        localStorage.setItem('headerContent', defaultHeader);
    }

    if (!localStorage.getItem('logoSettings')) {
        const defaultLogo = {
            imageUrl: '',
            text: 'ပေါင်း\nဗိုက်ဖောင်းအောင်',
            backgroundColor: '#d4a574'
        };
        localStorage.setItem('logoSettings', JSON.stringify(defaultLogo));
    }

    if (!localStorage.getItem('bannerImage')) {
        localStorage.setItem('bannerImage', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800');
    }
}

// Load menu items
function loadMenuItems() {
    const menuGrid = document.getElementById('menuGrid');
    const menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];

    menuGrid.innerHTML = '';

    menuItems.forEach(item => {
        const menuItemDiv = document.createElement('div');
        menuItemDiv.className = 'menu-item';
        menuItemDiv.setAttribute('data-category', item.category || '');
        menuItemDiv.style.cursor = 'pointer';
        menuItemDiv.onclick = () => showMenuDetail(item);
        menuItemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-item-image">
            <div class="menu-item-content">
                <div class="menu-item-name">${item.name}</div>
                <div class="menu-item-footer">
                    <span class="menu-item-price">Ks ${item.price.toLocaleString()}</span>
                </div>
            </div>
        `;
        menuGrid.appendChild(menuItemDiv);
    });
}

// Show menu item detail modal
function showMenuDetail(item) {
    const modal = document.getElementById('menuDetailModal');
    const detailImage = document.getElementById('detailImage');
    const detailName = document.getElementById('detailName');
    const detailPrice = document.getElementById('detailPrice');
    const detailDescription = document.getElementById('detailDescription');
    
    detailImage.src = item.image;
    detailImage.alt = item.name;
    detailName.textContent = item.name;
    detailPrice.textContent = `Ks ${item.price.toLocaleString()}`;
    detailDescription.textContent = item.description || 'No description available.';
    
    modal.style.display = 'block';
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

// Close menu detail modal
function closeMenuDetail() {
    const modal = document.getElementById('menuDetailModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking X button
document.addEventListener('DOMContentLoaded', function() {
    const closeBtn = document.querySelector('.menu-detail-close');
    if (closeBtn) {
        closeBtn.onclick = closeMenuDetail;
    }
    
    // Close modal when clicking outside of content
    const modal = document.getElementById('menuDetailModal');
    if (modal) {
        modal.onclick = function(event) {
            if (event.target === modal) {
                closeMenuDetail();
            }
        };
    }
});

// Load header content
function loadHeaderContent() {
    const headerText = document.getElementById('headerText');
    const content = localStorage.getItem('headerContent') || '';
    const headerColor = localStorage.getItem('headerBackgroundColor') || '#8b7355';
    const lines = content.split('\n');

    // Apply header background color
    const header = document.querySelector('.header');
    if (header) {
        header.style.backgroundColor = headerColor;
    }

    headerText.innerHTML = '';
    lines.forEach(line => {
        const p = document.createElement('p');
        p.textContent = line;
        headerText.appendChild(p);
    });
}

// Load logo settings
function loadLogoSettings() {
    const logoSettings = JSON.parse(localStorage.getItem('logoSettings')) || {};
    const logoCircle = document.getElementById('logoCircle');
    const logoImage = document.getElementById('logoImage');
    

    
    if (logoSettings.imageUrl) {
        logoImage.src = logoSettings.imageUrl;
        logoImage.style.display = 'block';
    } else {
        logoImage.style.display = 'none';
    }

    }

// Load banner image
function loadBannerImage() {
    const bannerImage = document.getElementById('bannerImage');
    const imageUrl = localStorage.getItem('bannerImage') || '';

    if (imageUrl) {
        bannerImage.src = imageUrl;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    loadMenuItems();
    loadHeaderContent();
    loadLogoSettings();
    loadBannerImage();
    loadCategoryDropdown();
    updateSectionTitle();
    updateCategoriesButton();
    applyNavigationColors();
});

// Update Categories button visibility
function updateCategoriesButton() {
    const categoriesBtn = document.getElementById('categoriesBtn');
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    
    if (categoriesBtn) {
        if (categories.length === 0) {
            categoriesBtn.style.display = 'none';
        } else {
            categoriesBtn.style.display = 'block';
        }
    }
}

// Apply navigation colors from admin settings
function applyNavigationColors() {
    const navColors = JSON.parse(localStorage.getItem('navColors')) || {};
    
    if (navColors.categoriesButton) {
        const categoriesBtn = document.getElementById('categoriesBtn');
        if (categoriesBtn) {
            categoriesBtn.style.backgroundColor = navColors.categoriesButton;
        }
    }
    
    if (navColors.searchButton) {
        const searchBtns = document.querySelectorAll('.nav-btn:not(#categoriesBtn)');
        searchBtns.forEach(btn => {
            btn.style.backgroundColor = navColors.searchButton;
        });
    }
    
    if (navColors.categoryHeader) {
        const sectionTitle = document.querySelector('.section-title');
        if (sectionTitle) {
            sectionTitle.style.backgroundColor = navColors.categoryHeader;
        }
    }
}

// Update section title based on first category or default
function updateSectionTitle() {
    const sectionTitle = document.querySelector('.section-title');
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    
    if (sectionTitle) {
        if (categories.length > 0) {
            sectionTitle.textContent = categories[0].name;
            sectionTitle.style.display = 'block';
        } else {
            // Hide section title if no categories exist
            sectionTitle.style.display = 'none';
        }
    }
}


// Search functionality
function toggleSearch() {
    const searchContainer = document.getElementById('searchContainer');
    const searchInput = document.getElementById('searchInput');
    const sectionTitle = document.querySelector('.section-title');
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    
    if (searchContainer.style.display === 'none') {
        searchContainer.style.display = 'flex';
        searchInput.focus();
        // Hide section title during search
        if (sectionTitle) {
            sectionTitle.style.display = 'none';
        }
    } else {
        searchContainer.style.display = 'none';
        clearSearch();
        // Show section title again only if categories exist
        if (sectionTitle && categories.length > 0) {
            sectionTitle.style.display = 'block';
        }
    }
}

function searchMenu() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase().trim();
    const menuItems = document.querySelectorAll('.menu-item');
    const sectionTitle = document.querySelector('.section-title');
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    
    // Hide section title during search
    if (sectionTitle && searchTerm) {
        sectionTitle.style.display = 'none';
    } else if (sectionTitle && !searchTerm && categories.length > 0) {
        sectionTitle.style.display = 'block';
    }
    
    menuItems.forEach(item => {
        const itemName = item.querySelector('.menu-item-name').textContent.toLowerCase();
        
        if (itemName.includes(searchTerm)) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.value = '';
    
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.classList.remove('hidden');
    });
    
    // Show section title again only if categories exist
    const sectionTitle = document.querySelector('.section-title');
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    if (sectionTitle && categories.length > 0) {
        sectionTitle.style.display = 'block';
    }
}


// Category functionality
let currentCategory = '';

function loadCategoryDropdown() {
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    const menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];
    const categoryList = document.getElementById('categoryList');
    
    categoryList.innerHTML = '';
    
    categories.forEach(category => {
        // Count items in this category
        const itemCount = menuItems.filter(item => item.category === category.name).length;
        
        const button = document.createElement('button');
        button.className = 'category-item';
        button.innerHTML = `${category.name} <span class="category-count">(${itemCount})</span>`;
        button.onclick = () => filterByCategory(category.name);
        categoryList.appendChild(button);
    });
}

function toggleCategories() {
    const dropdown = document.getElementById('categoryDropdown');
    const searchContainer = document.getElementById('searchContainer');
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    
    // Don't show dropdown if no categories exist
    if (categories.length === 0) {
        return;
    }
    
    // Close search if open
    if (searchContainer.style.display !== 'none') {
        toggleSearch();
    }
    
    if (dropdown.style.display === 'none') {
        dropdown.style.display = 'block';
        loadCategoryDropdown();
    } else {
        dropdown.style.display = 'none';
    }
}

function filterByCategory(category) {
    currentCategory = category;
    const menuItems = document.querySelectorAll('.menu-item');
    const sectionTitle = document.querySelector('.section-title');
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    
    // Update active state
    document.querySelectorAll('.category-item').forEach(btn => {
        btn.classList.remove('active');
    });
    
    if (category === '') {
        // Show all items
        menuItems.forEach(item => {
            item.classList.remove('hidden');
        });
        
        // Update section title to first category or hide if no categories
        if (sectionTitle) {
            if (categories.length > 0) {
                sectionTitle.textContent = categories[0].name;
                sectionTitle.style.display = 'block';
            } else {
                sectionTitle.style.display = 'none';
            }
        }
    } else {
        // Filter by category
        menuItems.forEach(itemEl => {
            const itemCategory = itemEl.getAttribute('data-category');
            if (itemCategory === category) {
                itemEl.classList.remove('hidden');
            } else {
                itemEl.classList.add('hidden');
            }
        });
        
        // Update section title to selected category
        if (sectionTitle) {
            sectionTitle.textContent = category;
            sectionTitle.style.display = 'block';
        }
        
        // Set active button
        if (event && event.target) {
            event.target.classList.add('active');
        }
    }
    
    // Close dropdown
    document.getElementById('categoryDropdown').style.display = 'none';
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('categoryDropdown');
    const categoriesBtn = document.getElementById('categoriesBtn');
    
    // Check if click is outside the dropdown and not on the categories button
    if (dropdown && dropdown.style.display !== 'none' && 
        !dropdown.contains(event.target) && 
        !categoriesBtn.contains(event.target)) {
        dropdown.style.display = 'none';
    }
});
