document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize Lucide Icons
    lucide.createIcons();

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
    
    // --- "Load More" Button Functionality ---
    const loadMoreBtn = document.getElementById('load-more-btn');
    const postsFeed = document.getElementById('posts-feed');
    
    if (loadMoreBtn && postsFeed) {
        loadMoreBtn.addEventListener('click', function() {
            // 1. Show loading state
            this.classList.add('loading');
            this.textContent = "Loading";
            
            // 2. Simulate a network request
            setTimeout(() => {
                // 3. Create and append new posts
                for (let i = 0; i < 2; i++) {
                    const newPost = createDummyPost();
                    postsFeed.appendChild(newPost);
                    observer.observe(newPost);
                }
                
                // 4. Reset button state
                this.classList.remove('loading');
                this.textContent = "Load More";
                
            }, 1500);
        });
    }

    /**
     * Creates a new dummy post element.
     */
    function createDummyPost() {
        const article = document.createElement('article');
        article.className = 'post-card';

        const titles = [
            "Exploring the New Features in ES2025",
            "A Guide to Building Responsive Layouts with Grid",
            "The Rise of AI in Modern Web Development",
            "Why State Management is Crucial for Large Apps"
        ];
        
        const excerpts = [
            "A look at the latest additions to the JavaScript language and how to use them.",
            "Learn the fundamentals of CSS Grid to create complex, flexible, and responsive designs.",
            "How artificial intelligence is changing the way we build and interact with websites.",
            "An overview of libraries like Redux and Zustand for managing application state."
        ];

        const randomTitle = titles[Math.floor(Math.random() * titles.length)];
        const randomExcerpt = excerpts[Math.floor(Math.random() * excerpts.length)];

        article.innerHTML = `
            <div class="post-content">
                <p class="post-date">A few moments ago</p>
                <h2 class="post-title"><a href="#">${randomTitle}</a></h2>
                <p class="post-excerpt">${randomExcerpt}</p>
            </div>
            <a href="#" class="post-image-link">
                <div class="post-image-placeholder">
                    <span>image</span>
                </div>
            </a>
        `;
        
        // Prepare for animation
        article.style.opacity = '0';
        article.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        article.style.transform = 'translateY(20px)';

        return article;
    }
    
    // --- Animate elements on scroll ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        .visible {
            opacity: 1 !important;
            /* === FIX: Corrected typo !Gimportant to !important === */
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(styleSheet);
    
    const elementsToAnimate = document.querySelectorAll('.post-card, .widget, .load-more-btn');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        el.style.transform = 'translateY(20px)';
        observer.observe(el);
    });

    // === This code will now run because the script doesn't error above ===
    
    const searchContainer = document.getElementById('search-container');
    const searchInput = document.getElementById('search-input');
    
    if (searchContainer && searchInput) {
        
        // We add ONE listener to the container.
        searchContainer.addEventListener('click', (e) => {
            // e.target is the specific element that was clicked
            const clickedElement = e.target;
            
            // We use .closest() to see if the click was ON or INSIDE
            // the search icon.
            if (clickedElement.closest('#search-icon')) {
                const isInputHidden = window.getComputedStyle(searchInput).display === 'none';
                
                if (isInputHidden) {
                    // This was a click on the mobile search button
                    e.preventDefault(); 
                    searchContainer.classList.add('search-active');
                    searchInput.focus();
                }
                // On desktop, we do nothing and let the click
                // fall through to the input field.
            }
            
            // Check if the click was ON or INSIDE the close icon.
            if (clickedElement.closest('#close-search-icon')) {
                searchContainer.classList.remove('search-active');
            }
        });
    }
    // === END OF SEARCH LOGIC ===
});

