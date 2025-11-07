// Category filtering functionality
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const categorySections = document.querySelectorAll('.category-section');

    // Show all categories by default
    showCategory('all');

    // Add event listeners to navigation buttons
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show selected category
            showCategory(category);
            
            // Smooth scroll to top of main content
            document.querySelector('main').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    function showCategory(category) {
        const introSection = document.querySelector('.intro-section');
        const conclusionSection = document.querySelector('.conclusion-section');
        
        categorySections.forEach(section => {
            section.classList.remove('active');
            
            if (category === 'all') {
                section.classList.add('active');
                if (introSection) introSection.style.display = 'block';
                if (conclusionSection) conclusionSection.style.display = 'block';
            } else if (section.getAttribute('data-category') === category) {
                section.classList.add('active');
                if (introSection) introSection.style.display = 'none';
                if (conclusionSection) conclusionSection.style.display = 'none';
            }
        });
    }

    // Add image error handling with better placeholder
    const images = document.querySelectorAll('.artifact-card img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Cdefs%3E%3ClinearGradient id="grad" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23E91E63;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%239C27B0;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill="url(%23grad)" width="400" height="400"/%3E%3Ctext fill="white" font-family="Arial, sans-serif" font-size="24" font-weight="bold" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImage Not Available%3C/text%3E%3C/svg%3E';
            this.alt = 'Image not available';
            this.style.objectFit = 'cover';
        });
        
        // Add loading state
        img.addEventListener('load', function() {
            this.parentElement.classList.remove('loading');
        });
    });

    // Handle 3D model loading errors
    const modelViewers = document.querySelectorAll('model-viewer');
    modelViewers.forEach(viewer => {
        viewer.addEventListener('error', function() {
            // Model file not found - show poster/placeholder
            const poster = this.querySelector('.model-poster');
            if (poster) {
                poster.style.display = 'block';
            }
        });
        
        viewer.addEventListener('load', function() {
            // Model loaded successfully - hide poster
            const poster = this.querySelector('.model-poster');
            if (poster) {
                poster.style.display = 'none';
            }
        });
    });

    // Add intersection observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all artifact cards
    document.querySelectorAll('.artifact-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Smooth scroll for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add parallax effect to header on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        const header = document.querySelector('header');
        
        if (currentScroll <= 0) {
            header.style.transform = 'translateY(0)';
        } else {
            header.style.transform = `translateY(${currentScroll * 0.5}px)`;
            header.style.opacity = 1 - (currentScroll / 300);
        }
        
        lastScroll = currentScroll;
    });

    // Image Modal Functionality
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeBtn = document.querySelector('.modal-close');

    // Get all artifact card images
    const artifactImages = document.querySelectorAll('.artifact-card img');

    artifactImages.forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = 'block';
            modalImg.src = this.src;
            modalImg.alt = this.alt;
            
            // Get the title from the card
            const card = this.closest('.artifact-card');
            const title = card.querySelector('h4')?.textContent || '';
            const year = card.querySelector('.year')?.textContent || '';
            modalCaption.textContent = year ? `${title} (${year})` : title;
            
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal when clicking the X
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside the image
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});

