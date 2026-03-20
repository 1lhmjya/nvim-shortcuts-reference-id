// Neovim Reference - Shared JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize search functionality
    initSearch();
});

function initSearch() {
    const searchBox = document.getElementById('searchBox');
    if (!searchBox) return;
    
    searchBox.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase().trim();
        const cards = document.querySelectorAll('.shortcut-card');
        
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            if (query === '' || text.includes(query)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
    
    // Clear search on ESC
    searchBox.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            searchBox.value = '';
            searchBox.dispatchEvent(new Event('input'));
            searchBox.blur();
        }
    });
}

// Keyboard shortcuts for the reference site itself
document.addEventListener('keydown', function(e) {
    // Focus search with /
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        const searchBox = document.getElementById('searchBox');
        if (searchBox) {
            searchBox.focus();
        }
    }
});
