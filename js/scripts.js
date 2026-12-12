if (document.body.classList.contains('home-page')) {
    window.addEventListener('pageshow', function() {
        if (!window.location.hash || window.location.hash === '#top') {
            window.scrollTo(0, 0);
        }
    });
}

window.addEventListener('load', function() {
    const loader = document.getElementById('gallery-loader');
    const gallery = document.getElementById('actual-gallery');

    // Add a 2-second delay so the animation is visible
    setTimeout(function() {
        if (loader && gallery) {
            loader.style.display = 'none';
            gallery.style.display = 'block';
            
            // Re-initialize AOS now that the gallery is visible
            AOS.init({
                duration: 800,
                once: true,
                offset: 100
            });
            AOS.refresh();
        }
    }, 0); // 2000 milliseconds = 2 seconds
});

document.addEventListener('DOMContentLoaded', function() {
    const contactDrawer = document.getElementById('contact-drawer');
    const closeBtn = document.getElementById('close-drawer');
    const connectLinks = document.querySelectorAll('a[href="#contact-drawer"]');

    if (contactDrawer instanceof HTMLDialogElement) {
        connectLinks.forEach(function(link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                if (!contactDrawer.open) {
                    contactDrawer.showModal();
                }
            });
        });

        if (window.location.hash === '#contact-drawer') {
            contactDrawer.showModal();
        }
    }

    if (closeBtn && contactDrawer instanceof HTMLDialogElement) {
        closeBtn.addEventListener('click', function() {
            contactDrawer.close();
        });

        contactDrawer.addEventListener('cancel', function(event) {
            event.preventDefault();
            contactDrawer.close();
        });

        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && contactDrawer.open) {
                event.preventDefault();
                contactDrawer.close();
            }
        });

        contactDrawer.addEventListener('click', function(event) {
            if (event.target === contactDrawer) {
                contactDrawer.close();
            }
        });
    }

    const sectionButtons = document.querySelectorAll('[data-section-target]');
    const sectionPanels = document.querySelectorAll('[data-section-panel]');

    sectionButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const target = button.getAttribute('data-section-target');

            sectionButtons.forEach(function(tab) {
                const isActive = tab === button;
                tab.classList.toggle('active', isActive);
                tab.setAttribute('aria-pressed', String(isActive));
            });

            sectionPanels.forEach(function(panel) {
                panel.hidden = panel.id !== target;
            });
        });
    });
});


window.addEventListener('load', function() {
    // Initialize AOS regardless of other elements
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });

    const loader = document.getElementById('gallery-loader');
    const gallery = document.getElementById('actual-gallery');

    if (loader && gallery) {
        loader.style.display = 'none';
        gallery.style.display = 'block';
        AOS.refresh();
    }
});
