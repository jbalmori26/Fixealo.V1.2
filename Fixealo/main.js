document.addEventListener('DOMContentLoaded', () => {
    
    // --- Render Categories in Sidebar ---
    const categoryList = document.getElementById('category-list');
    let currentCategoryFilter = null;
    // First item is 'All'
    const allLi = document.createElement('li');
    allLi.className = 'category-item active';
    allLi.textContent = 'Ver Todos';
    allLi.addEventListener('click', () => {
        currentCategoryFilter = null;
        updateActiveCategory(allLi);
        currentPage = 1;
        renderAds();
    });
    categoryList.appendChild(allLi);
    // Alphabetical sort is already true in array, but just in case
    const sortedCategories = [...window.CATEGORIES].sort((a, b) => a.localeCompare(b));
    sortedCategories.forEach(cat => {
        const li = document.createElement('li');
        li.className = 'category-item';
        li.textContent = cat;
        li.addEventListener('click', () => {
            currentCategoryFilter = cat;
            updateActiveCategory(li);
            currentPage = 1;
            renderAds();
        });
        categoryList.appendChild(li);
    });
    function updateActiveCategory(activeElement) {
        document.querySelectorAll('.category-item').forEach(el => el.classList.remove('active'));
        activeElement.classList.add('active');
        
        const sectionTitle = document.getElementById('ads-section-title');
        sectionTitle.textContent = currentCategoryFilter ? `Anuncios: ${currentCategoryFilter}` : 'Anuncios Recientes';
    }
    // --- Render Ads & Pagination ---
    const adsListContainer = document.getElementById('ads-list');
    const paginationContainer = document.getElementById('pagination');
    const ITEMS_PER_PAGE = 15;
    let currentPage = 1;
    let filteredAds = [];
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    function renderAds() {
        adsListContainer.innerHTML = '';
        paginationContainer.innerHTML = '';
        const allAds = window.getAds();
        // Sort by newest first
        allAds.sort((a, b) => b.timestamp - a.timestamp);
        // Filter if necessary
        if (currentCategoryFilter) {
            filteredAds = allAds.filter(ad => ad.categories.includes(currentCategoryFilter));
        } else {
            filteredAds = allAds;
        }
        if (filteredAds.length === 0) {
            adsListContainer.innerHTML = '<p>No hay anuncios para mostrar en esta categoría.</p>';
            return;
        }
        // Pagination calculations
        const totalPages = Math.ceil(filteredAds.length / ITEMS_PER_PAGE);
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        const adsToDisplay = filteredAds.slice(startIndex, endIndex);
        // Render ad cards
        adsToDisplay.forEach(ad => {
            const card = document.createElement('article');
            card.className = 'ad-card';
            const categoriesHtml = ad.categories.map(c => `<span class="category-tag">${c}</span>`).join('');
            card.innerHTML = `
                <div class="ad-image">
                    <img src="${ad.image}" alt="${ad.titulo}">
                </div>
                <div class="ad-details">
                    <h3 class="ad-title">${ad.titulo}</h3>
                    <div class="ad-company">${ad.compania}</div>
                    <div class="ad-desc">${ad.descripcion.replace(/\\n/g, '<br>')}</div>
                    
                    <div class="ad-info-row">
                        <span class="ad-price">${ad.precio}</span>
                        <span class="ad-contact">📞 ${ad.contacto}</span>
                    </div>
                    
                    <div class="ad-categories">
                        ${categoriesHtml}
                    </div>
                </div>
            `;
            adsListContainer.appendChild(card);
            // Observe for animation
            observer.observe(card);
        });
        // Render pagination controls
        if (totalPages > 1) {
            for (let i = 1; i <= totalPages; i++) {
                const btn = document.createElement('button');
                btn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
                btn.textContent = i;
                btn.addEventListener('click', () => {
                    currentPage = i;
                    renderAds();
                    // scroll to top of ads
                    document.getElementById('ads-section-title').scrollIntoView({ behavior: 'smooth' });
                });
                paginationContainer.appendChild(btn);
            }
        }
    }
    // Initial render
    renderAds();
});