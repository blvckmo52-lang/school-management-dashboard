/**
 * Wait for the DOM to be fully loaded before running scripts
 * This ensures that all HTML elements are available in the DOM for manipulation.
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // --- User Profile Dropdown Logic ---
    const userProfile = document.getElementById('userProfile');
    const profileDropdown = document.getElementById('profileDropdown');

    // Toggle Profile Dropdown when clicking the user profile area
    userProfile.addEventListener('click', (e) => {
        // Stop the click from bubbling up to the window listener
        e.stopPropagation();
        // Add or remove the 'show' class to display/hide the dropdown
        profileDropdown.classList.toggle('show');
    });

    // --- Global Click Listener ---
    // Closes dropdowns if the user clicks anywhere else on the page
    window.addEventListener('click', () => {
        if (profileDropdown.classList.contains('show')) {
            profileDropdown.classList.remove('show');
        }
    });

    // --- Sidebar Submenu Toggle Logic ---
    // Finds all navigation items that have sub-menus (like "Classes" or "Attendance")
    const itemsWithSubmenu = document.querySelectorAll('.has-submenu');
    
    itemsWithSubmenu.forEach(item => {
        item.addEventListener('click', (e) => {
            // The submenu is the next element in the HTML after the .has-submenu item
            const submenu = item.nextElementSibling;
            
            // Toggle the visibility of the submenu
            if (submenu && submenu.classList.contains('submenu')) {
                submenu.classList.toggle('show');
                
                // Toggle the arrow icon direction (down vs up)
                const arrow = item.querySelector('.submenu-arrow');
                if (arrow.classList.contains('fa-chevron-down')) {
                    arrow.classList.replace('fa-chevron-down', 'fa-chevron-up');
                } else {
                    arrow.classList.replace('fa-chevron-up', 'fa-chevron-down');
                }
            }
        });
    });

    // --- Active Navigation State Logic ---
    // Updates the visual "active" state of sidebar links when clicked
    const navItems = document.querySelectorAll('.nav-item:not(.has-submenu)');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove 'active' class from all items first
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            // Add 'active' class to the currently clicked item
            item.classList.add('active');
        });
    });
});

