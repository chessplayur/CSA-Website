const toggleButton = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.layout-sidebar');

toggleButton.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

// Optional: close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !toggleButton.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    }
});
