document.addEventListener('DOMContentLoaded', function() {
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebarWrapper = document.getElementById('sidebar-wrapper');

    // Sidebar
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function(e) {
            e.preventDefault();
            sidebarWrapper.classList.toggle('toggled');
        });
    }

    // Mobile close
    document.addEventListener('click', function(event) {
        if (window.innerWidth >= 992) return;
        
        const isClickInsideSidebar = sidebarWrapper.contains(event.target);
        const isClickInsideToggle = sidebarToggle.contains(event.target);
        
        if (!isClickInsideSidebar && !isClickInsideToggle && sidebarWrapper.classList.contains('toggled')) {
            sidebarWrapper.classList.remove('toggled');
        }
    });

    // Resize
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 992) {
            sidebarWrapper.classList.remove('toggled');
        }
    });

    // Filter
    const filterInput = document.querySelector('input[placeholder="Filter activity..."]');
    if (filterInput) {
        filterInput.addEventListener('input', function(e) {
            const term = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(term) ? '' : 'none';
            });
        });
    }
});
