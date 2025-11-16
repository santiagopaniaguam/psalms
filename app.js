// Psalms data is loaded from psalms_complete.js
// This file contains all 150 Psalms in both KJV and modern (WEB) translations

// If psalmsData is not defined (file not found), show error
if (typeof psalmsData === 'undefined') {
    document.getElementById('results').innerHTML = '<div class="no-results">Error: Psalms data file not found. Please ensure psalms_complete.js is in the same directory.</div>';
}

let currentFilter = 'all';
let searchTimeout;

const searchInput = document.getElementById('searchInput');
const resultsDiv = document.getElementById('results');
const statsDiv = document.getElementById('stats');
const filterButtons = document.querySelectorAll('.filter-btn');
const darkModeToggle = document.getElementById('darkModeToggle');

// Dark mode functionality
const savedDarkMode = localStorage.getItem('darkMode') === 'true';
if (savedDarkMode) {
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
}

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
    localStorage.setItem('darkMode', isDarkMode);
});

// Initialize - show all Psalms
displayResults('');

// Search functionality
searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        displayResults(e.target.value);
    }, 300);
});

// Filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        displayResults(searchInput.value);
    });
});

function displayResults(searchTerm) {
    const term = searchTerm.toLowerCase().trim();
    let filteredPsalms = psalmsData;

    if (term) {
        // Check if the search term is a number (for Psalm number search)
        const psalmNumber = parseInt(term);

        if (!isNaN(psalmNumber) && psalmNumber >= 1 && psalmNumber <= 150) {
            // Search by Psalm number
            filteredPsalms = psalmsData.filter(psalm => psalm.number === psalmNumber);
        } else {
            // Search by text content
            filteredPsalms = psalmsData.filter(psalm => {
                const modernText = psalm.modern.map(v => v.text).join(' ').toLowerCase();
                const kjvText = psalm.kjv.map(v => v.text).join(' ').toLowerCase();
                return modernText.includes(term) || kjvText.includes(term);
            });
        }
    }

    if (filteredPsalms.length === 0) {
        resultsDiv.innerHTML = '<div class="no-results">No Psalms found matching your search.</div>';
        statsDiv.textContent = '';
        return;
    }

    statsDiv.textContent = `Showing ${filteredPsalms.length} Psalm${filteredPsalms.length !== 1 ? 's' : ''}`;

    resultsDiv.innerHTML = filteredPsalms.map(psalm => {
        let html = `<div class="psalm-card">
            <div class="psalm-number">Psalm ${psalm.number}</div>
            <div class="version-container">`;

        if (currentFilter === 'all' || currentFilter === 'modern') {
            html += `<div class="version">
                <div class="version-title">Modern Version (WEB)</div>
                ${psalm.modern.map(v => `
                    <div class="verse">
                        <span class="verse-number">${v.verse}.</span>
                        ${highlightText(v.text, term)}
                    </div>
                `).join('')}
            </div>`;
        }

        if (currentFilter === 'all' || currentFilter === 'kjv') {
            html += `<div class="version">
                <div class="version-title">King James Version</div>
                ${psalm.kjv.map(v => `
                    <div class="verse">
                        <span class="verse-number">${v.verse}.</span>
                        ${highlightText(v.text, term)}
                    </div>
                `).join('')}
            </div>`;
        }

        html += `</div></div>`;
        return html;
    }).join('');
}

function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}
