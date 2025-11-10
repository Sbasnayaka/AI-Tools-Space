// Main JavaScript for AI Tools Directory - JSON Version

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Filter tools functionality (for pages that use it)
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Show/hide tools based on filter
                const toolCards = document.querySelectorAll('.tool-item');
                toolCards.forEach(card => {
                    if (filter === 'all') {
                        card.style.display = 'block';
                    } else if (card.classList.contains(filter)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // Search box functionality (for inline search on pages)
    const searchBox = document.getElementById('searchTools');
    if (searchBox && !searchBox.closest('form')) {
        searchBox.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            const toolCards = document.querySelectorAll('.tool-item');
            
            toolCards.forEach(card => {
                const toolName = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
                const toolDesc = card.querySelector('.card-text')?.textContent.toLowerCase() || '';
                
                if (toolName.includes(searchTerm) || toolDesc.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});

// Utility function to load JSON data
async function loadToolsData() {
    try {
        const response = await fetch('data/tools.json');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error loading tools data:', error);
        return null;
    }
}

// Utility function to get category icon
function getCategoryIcon(categoryName) {
    const iconMap = {
        'presentation tools': 'tv',
        'writing assistants': 'pencil-alt',
        'visual design': 'paint-brush',
        'research assistants': 'search',
        'audio & video': 'film',
        'note taking': 'sticky-note',
        'code assistants': 'code'
    };
    return iconMap[categoryName.toLowerCase()] || 'folder';
}
