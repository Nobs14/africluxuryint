document.addEventListener('DOMContentLoaded', () => {

    const portfolioCategories = document.querySelector('.portfolio-categories');
    const portfolioGrid = document.querySelector('.portfolio-grid');
    const featuredProjectsGrid = document.querySelector('#featured-projects .portfolio-grid');

    // Removed portfolioItems array and related functions for dynamic generation
    // const portfolioItems = [
    //     {
    //         category: 'residential',
    //         title: 'Modern Family Home',
    //         image: 'https://via.placeholder.com/300x200/FF0000/FFFFFF?text=Residential+Project',
    //         description: 'A modern family home with open-plan living, spacious bedrooms, and a modern kitchen.',
    //         beforeAfterImage: true,
    //         beforeImage: 'https://via.placeholder.com/600x400/CCCCCC/FFFFFF?text=Before+Residential',
    //         afterImage: 'https://via.placeholder.com/600x400/FF0000/FFFFFF?text=After+Residential'
    //     },
    //     {
    //         category: 'commercial',
    //         title: 'Office Space Redesign',
    //         image: 'https://via.placeholder.com/300x200/000080/FFFFFF?text=Commercial+Project',
    //         description: 'A sleek and functional office space that maximizes space and promotes collaboration.',
    //         beforeAfterImage: false
    //     },
    //     {
    //         category: 'luxury-interiors',
    //         title: 'Elegant Living Room',
    //         image: 'https://via.placeholder.com/300x200/8B0000/FFFFFF?text=Luxury+Interior',
    //         description: 'An elegant living room with a sophisticated color palette and luxurious finishes.',
    //         beforeAfterImage: true,
    //         beforeImage: 'https://via.placeholder.com/600x400/CCCCCC/FFFFFF?text=Before+LivingRoom',
    //         afterImage: 'https://via.placeholder.com/600x400/8B0000/FFFFFF?text=After+LivingRoom'
    //     },
    //     {
    //         category: 'residential',
    //         title: 'Luxury Villa',
    //         image: 'https://via.placeholder.com/300x200/FF0000/FFFFFF?text=Residential+Project+2',
    //         description: 'A luxurious villa with a modern design, spacious interiors, and breathtaking views.',
    //         beforeAfterImage: false
    //     },
    //     {
    //         category: 'commercial',
    //         title: 'Retail Store Fit-out',
    //         image: 'https://via.placeholder.com/300x200/000080/FFFFFF?text=Commercial+Project+2',
    //         description: 'A retail store fit-out that combines functionality with a modern and inviting atmosphere.',
    //         beforeAfterImage: true,
    //         beforeImage: 'https://via.placeholder.com/600x400/CCCCCC/FFFFFF?text=Before+Retail',
    //         afterImage: 'https://via.placeholder.com/600x400/000080/FFFFFF?text=After+Retail'
    //     },
    //     {
    //         category: 'luxury-interiors',
    //         title: 'High-end Bedroom',
    //         image: 'https://via.placeholder.com/300x200/8B0000/FFFFFF?text=Luxury+Interior+2',
    //         description: 'A high-end bedroom with a luxurious design, comfortable layout, and premium materials.',
    //         beforeAfterImage: false
    //     }
    // ];

    // Removed renderPortfolioItems function as portfolio items are now static in HTML.
    // function renderPortfolioItems(targetGrid, itemsToRender) {
    //     targetGrid.innerHTML = '';
    //     itemsToRender.forEach(item => {
    //         const portfolioItemDiv = document.createElement('div');
    //         portfolioItemDiv.classList.add('portfolio-item');
    //         portfolioItemDiv.innerHTML = `
    //             <img src="${item.image}" alt="${item.title} - Afric Luxury Interiors & Construction">
    //             <h3>${item.title}</h3>
    //             <p class="portfolio-description">A brief description of the ${item.title.toLowerCase()} project, highlighting key design elements and challenges overcome.</p>
    //             <!-- Placeholder for Before/After if available -->
    //             ${item.beforeAfterImage ? `<a href="#" class="btn portfolio-btn" data-before="${item.beforeImage}" data-after="${item.afterImage}" data-title="${item.title}">View Before & After</a>` : ''}
    //         `;
    //         portfolioItemDiv.querySelector('img').classList.add('lazy-load'); // Add lazy-load class to portfolio images
    //         targetGrid.appendChild(portfolioItemDiv);
    //     });
    // }

    // Removed dynamic loading calls for portfolio items as they are now static in HTML.
    // if (portfolioGrid) {
    //     renderPortfolioItems(portfolioGrid, portfolioItems);
    // }

    // if (featuredProjectsGrid) {
    //     const featuredItems = portfolioItems.slice(0, 3); // Show first 3 projects
    //     renderPortfolioItems(featuredProjectsGrid, featuredItems);
    // }

    // Event listener for category buttons (removed as filtering is now handled by static HTML/CSS or not needed)
    if (portfolioCategories) {
        portfolioCategories.addEventListener('click', (e) => {
            if (e.target.classList.contains('category-btn')) {
                document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                const filterCategory = e.target.dataset.category;
                // For static HTML, we'll show/hide items directly instead of re-rendering
                document.querySelectorAll('.portfolio-item').forEach(item => {
                    if (filterCategory === 'all' || item.dataset.category === filterCategory) {
                        item.style.display = 'block'; // Show item
                    } else {
                        item.style.display = 'none'; // Hide item
                    }
                });
            }
        });
    }

    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
        portfolioSection.classList.add('is-visible');
    }

    // Lazy Loading Images and Backgrounds
    const lazyLoadTargets = document.querySelectorAll('.lazy-load, .parallax-bg[data-bg-image], .hero-video-background');

    const lazyLoadObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                if (target.tagName === 'IMG' && target.dataset.src) {
                    target.src = target.dataset.src;
                    target.onload = () => target.classList.remove('lazy-load'); // Remove class after load
                } else if (target.classList.contains('parallax-bg') && target.dataset.bgImage) {
                    target.style.backgroundImage = `url('${target.dataset.bgImage}')`;
                } else if (target.tagName === 'VIDEO' && target.dataset.src) {
                    const sourceMp4 = target.querySelector('source[type="video/mp4"]');
                    const sourceWebm = target.querySelector('source[type="video/webm"]');
                    if (sourceMp4) sourceMp4.src = target.dataset.src;
                    if (sourceWebm) sourceWebm.src = target.dataset.webm; // Load webm source if available
                    target.load();
                }
                observer.unobserve(target);
            }
        });
    }, {
        rootMargin: '0px 0px 100px 0px',
        threshold: 0.01
    });

    lazyLoadTargets.forEach(target => {
        lazyLoadObserver.observe(target);
    });

    // Simple scroll animation for sections
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // For text elements, add textFadeIn as well
                const textElements = entry.target.querySelectorAll('p, h1, h2, h3, h4, h5, h6, strong, span, li');
                textElements.forEach((textEl, index) => {
                    textEl.style.animationDelay = `${index * 0.1}s`;
                    // textEl.classList.add('textFadeIn'); // Removed as fadeInUp already handles text animation
                });
                observer.unobserve(entry.target);
            } else {
                // Optional: Remove is-visible and textFadeIn when out of view to allow re-animation
                entry.target.classList.remove('is-visible');
                const textElements = entry.target.querySelectorAll('p, h1, h2, h3, h4, h5, h6, strong, span, li');
                textElements.forEach(textEl => {
                    // textEl.classList.remove('textFadeIn'); // Removed as fadeInUp already handles text animation
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Our Process Timeline Animation (re-using general section observer)
    // Removed dedicated timeline observer, using the general section observer instead.
    // No changes needed for timeline items as they already have .is-visible class logic handled by the main observer.

    // Client/Partnership Showcase Animation (re-using general section observer)
    const clientsSection = document.getElementById('clients');
    if (clientsSection) {
        const clientLogos = document.querySelectorAll('.client-logo img'); // Target images directly
        clientLogos.forEach(logo => {
            logo.classList.add('lazy-load'); // Add lazy-load class for client logos
            lazyLoadObserver.observe(logo);
        });
    }

    // Animated Statistics Counters
    const statisticsSection = document.getElementById('statistics');
    if (statisticsSection) {
        const counters = document.querySelectorAll('.statistic-item .counter');
        const speed = 200; // The lower the speed, the faster the count

        const animateCounter = (counter) => {
            const target = +counter.getAttribute('data-target');
            const updateCount = () => {
                const count = +counter.innerText;
                const increment = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 1); // Adjust speed of animation
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        };

        const statisticsObserverOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5 // Trigger when 50% of the section is visible
        };

        const statisticsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    counters.forEach(animateCounter);
                    observer.unobserve(entry.target); // Stop observing once animated
                }
            });
        }, statisticsObserverOptions);

        statisticsObserver.observe(statisticsSection);
    }

    // Dynamic header on scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) { // Adjust this value as needed
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Progress Bar on Scroll
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollPercent = (scrollTop / scrollHeight) * 100;
            progressBar.style.width = `${scrollPercent}%`;
        });
    }

    // Custom cursor and micro-interactions
    // Conditionally create custom cursor for desktop only
    if (window.innerWidth > 992) {
        const customCursor = document.createElement('div');
        customCursor.classList.add('custom-cursor');
        document.body.appendChild(customCursor);

        document.addEventListener('mousemove', (e) => {
            customCursor.style.left = `${e.clientX}px`;
            customCursor.style.top = `${e.clientY}px`;
        });

        const interactiveElements = document.querySelectorAll('button, .btn, a, .category-btn, .team-member, .service-item, .portfolio-item, .social-links a');

        interactiveElements.forEach(element => {
            element.addEventListener('mouseover', () => {
                customCursor.classList.add('hovered');
            });
            element.addEventListener('mouseout', () => {
                customCursor.classList.remove('hovered');
            });
        });
    }

    // Back to Top button functionality (dynamic visibility)
    const backToTopBtn = document.getElementById('backToTopBtn');

    if (backToTopBtn) {
        const toggleBackToTop = () => {
            if (window.scrollY > 150) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        };

        // Initial state
        toggleBackToTop();

        // Listen for scroll
        window.addEventListener('scroll', toggleBackToTop, { passive: true });

        // Smooth scroll to top on click
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Hamburger menu functionality
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    if (hamburgerMenu && navLinks) {
        hamburgerMenu.addEventListener('click', () => {
            hamburgerMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked (for single-page feel or on navigation)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburgerMenu.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Highlight active navigation link
    const navLinksList = document.querySelectorAll('.nav-links a');
    const currentPath = window.location.pathname.split('/').pop(); // Get current page filename

    navLinksList.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Pre-loader functionality
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Ensure the preloader fades out only after all critical resources are loaded
        window.addEventListener('load', () => {
            preloader.classList.add('hidden');
            preloader.addEventListener('transitionend', () => {
                preloader.remove();
            }, { once: true }); // Remove event listener after it fires once
        });
    }

    // Testimonials Carousel functionality
    const testimonialsCarousel = document.querySelector('.testimonials-carousel');
    if (testimonialsCarousel) {
        const testimonialItems = testimonialsCarousel.querySelectorAll('.testimonial-item');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        const paginationDots = document.querySelectorAll('.pagination-dots .dot');
        let currentIndex = 0;
        let intervalId;

        function showTestimonial(index) {
            testimonialItems.forEach((item, i) => {
                item.classList.remove('active');
                if (i === index) {
                    item.classList.add('active');
                }
            });
            paginationDots.forEach((dot, i) => {
                dot.classList.remove('active');
                if (i === index) {
                    dot.classList.add('active');
                }
            });
        }

        function nextTestimonial() {
            currentIndex = (currentIndex + 1) % testimonialItems.length;
            showTestimonial(currentIndex);
        }

        function prevTestimonial() {
            currentIndex = (currentIndex - 1 + testimonialItems.length) % testimonialItems.length;
            showTestimonial(currentIndex);
        }

        function startAutoplay() {
            intervalId = setInterval(nextTestimonial, 5000); // Change testimonial every 5 seconds
        }

        function stopAutoplay() {
            clearInterval(intervalId);
        }

        prevBtn.addEventListener('click', () => {
            stopAutoplay();
            prevTestimonial();
            startAutoplay();
        });

        nextBtn.addEventListener('click', () => {
            stopAutoplay();
            nextTestimonial();
            startAutoplay();
        });

        paginationDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                stopAutoplay();
                currentIndex = index;
                showTestimonial(currentIndex);
                startAutoplay();
            });
        });

        // Initial display and autoplay start
        showTestimonial(currentIndex);
        startAutoplay();
    }

});
