document.addEventListener('DOMContentLoaded', function () {
    const input = document.querySelector('.search-container input');
    const buttons = document.querySelectorAll('.buttons-container button');

    // Trigger search on Enter key press
    input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            performSearch();
        }
    });

    // Trigger search on "Pesquise Google" button click
    buttons[0].addEventListener('click', function () {
        performSearch();
    });

    // Trigger "I'm Feeling Lucky" on second button click
    buttons[1].addEventListener('click', function () {
        feelingLucky();
    });

    function performSearch() {
        const query = input.value.trim();
        if (query) {
            const url = 'https://www.google.com/search?q=' + encodeURIComponent(query);
            window.open(url, '_blank');
        }
    }

    function feelingLucky() {
        const query = input.value.trim();
        if (query) {
            const url = 'https://www.google.com/search?q=' + encodeURIComponent(query) + '&btnI=I';
            window.open(url, '_blank');
        }
    }
});
