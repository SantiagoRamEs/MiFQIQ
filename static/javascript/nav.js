document.addEventListener('DOMContentLoaded', function() {
    const navMenu = document.querySelector('.nav-menu');
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (!navMenu || !menuToggle || !navList) {
        return;
    }

    function closeMenu(returnFocus = false) {
        navList.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
        if (returnFocus) {
            menuToggle.focus();
        }
    }

    menuToggle.addEventListener('click', function() {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        navList.hidden = isExpanded;
        menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    });

    document.addEventListener('click', function(event) {
        if (!navMenu.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && !navList.hidden) {
            closeMenu(true);
        }
    });

    navList.addEventListener('click', function(event) {
        if (event.target.closest('a, button[type="submit"]')) {
            closeMenu();
        }
    });
});