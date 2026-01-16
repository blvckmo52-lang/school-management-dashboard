document.addEventListener('DOMContentLoaded', () => {
    const userProfile = document.getElementById('userProfile');
    const profileDropdown = document.getElementById('profileDropdown');

    // Toggle Profile Dropdown
    userProfile.addEventListener('click', (e) => {
        e.stopPropagation();
        profileDropdown.classList.toggle('show');
    });

    // Close dropdowns on click outside
    window.addEventListener('click', () => {
        if (profileDropdown.classList.contains('show')) {
            profileDropdown.classList.remove('show');
        }
    });

    // Navigation item submenus toggle
    const itemsWithSubmenu = document.querySelectorAll('.has-submenu');
    itemsWithSubmenu.forEach(item => {
        item.addEventListener('click', (e) => {
            const submenu = item.nextElementSibling;
            if (submenu && submenu.classList.contains('submenu')) {
                submenu.classList.toggle('show');
                const arrow = item.querySelector('.submenu-arrow');
                if (arrow.classList.contains('fa-chevron-down')) {
                    arrow.classList.replace('fa-chevron-down', 'fa-chevron-up');
                } else {
                    arrow.classList.replace('fa-chevron-up', 'fa-chevron-down');
                }
            }
        });
    });

    // Navigation item active state handling
    const navItems = document.querySelectorAll('.nav-item:not(.has-submenu)');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });
});

