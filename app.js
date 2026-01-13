
        // Mobile menu toggle
        document.addEventListener('DOMContentLoaded', function() {
            const menuToggle = document.querySelector('header button.md\\:hidden');
            const mobileMenu = document.getElementById('mobile-menu');
            const closeMenu = document.getElementById('close-menu');
            
            menuToggle.addEventListener('click', function() {
                mobileMenu.classList.remove('hidden');
            });
            
            closeMenu.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });