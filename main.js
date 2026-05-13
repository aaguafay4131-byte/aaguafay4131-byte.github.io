const $ = window.$;

// Navbar Toggle Functionality
let hidden = false;
const $navbar = $('#navbar');
const $toggleBtn = $('#navbarToggle');
const $toggleIcon = $toggleBtn.find('i');

$toggleBtn.on('click', function() {
    hidden = !hidden;
    if (hidden) {
        $navbar.addClass('navbar__hidden');
        $toggleIcon.removeClass('fa-chevron-up').addClass('fa-chevron-down');
    } else {
        $navbar.removeClass('navbar__hidden');
        $toggleIcon.removeClass('fa-chevron-down').addClass('fa-chevron-up');
    }
});

// Reset navbar state on window resize
function resetNavbarOnResize() {
    if ($(window).width() > 768) {
        $navbar.removeClass('navbar__hidden');
        hidden = false;
        $toggleIcon.removeClass('fa-chevron-down').addClass('fa-chevron-up');
    }
}

$(window).on('resize', resetNavbarOnResize);

// Scroll to Top Button
$(window).on('scroll', function() {
    if ($(window).scrollTop() > 300) {
        $('#scrollToTop').fadeIn(300);
    } else {
        $('#scrollToTop').fadeOut(300);
    }
});

$('#scrollToTop').on('click', function() {
    $('html, body').animate({ scrollTop: 0 }, 600);
});

// Smooth scroll for nav links
$('nav a').on('click', function(e) {
    e.preventDefault();
    
    const targetId = $(this).attr('href');
    const targetSection = $(targetId);
    const navbarHeight = $('nav').outerHeight();
    
    if (targetSection.length) {
        const targetPosition = targetSection.offset().top - navbarHeight;
        $('html, body').animate({ scrollTop: targetPosition }, 800);
        
        // Close mobile menu after clicking (if open)
        if ($(window).width() <= 768 && !$navbar.hasClass('navbar__hidden')) {
            hidden = true;
            $navbar.addClass('navbar__hidden');
            $toggleIcon.removeClass('fa-chevron-up').addClass('fa-chevron-down');
        }
    }
});

// Active link highlighting on scroll
$(window).on('scroll', function() {
    const scrollPosition = $(window).scrollTop();
    const navbarHeight = $('nav').outerHeight();
    const windowHeight = $(window).height();
    const documentHeight = $(document).height();
    
    $('section').each(function() {
        const section = $(this);
        const sectionTop = section.offset().top - navbarHeight - 50;
        const sectionBottom = sectionTop + section.outerHeight();
        const sectionId = section.attr('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            $('nav a').removeClass('active');
            $(`nav a[href="#${sectionId}"]`).addClass('active');
        }
    });
    
    if (scrollPosition + windowHeight >= documentHeight - 50) {
        $('nav a').removeClass('active');
        $('nav a[href="#contact"]').addClass('active');
    }
});

// Check if element is in viewport
function isInViewport(element) {
    const rect = element[0].getBoundingClientRect();
    return rect.top < $(window).height() - 100 && rect.bottom > 0;
}

// Skills stars animation
$(window).on('scroll', function() {
    $('.skill-item').each(function() {
        const item = $(this);
        if (isInViewport(item) && !item.hasClass('animated')) {
            item.addClass('animated');
            
            const starsContainer = item.find('.skill-item__stars');
            const level = parseInt(starsContainer.attr('data-level'));
            const stars = starsContainer.find('.fa-star');
            
            // Clear any existing filled stars
            stars.removeClass('filled');
            
            // Animate stars filling
            stars.each(function(index) {
                if (index < level) {
                    $(this).delay(index * 100).queue(function(next) {
                        $(this).addClass('filled');
                        next();
                    });
                }
            });
        }
    });
});

// Star hover effects
$(document).on('mouseenter', '.skill-item__stars', function() {
    $(this).find('.fa-star.filled').css({
        'transform': 'scale(1.2)',
        'transition': 'transform 0.3s ease'
    });
});

$(document).on('mouseleave', '.skill-item__stars', function() {
    $(this).find('.fa-star.filled').css({
        'transform': 'scale(1)',
        'transition': 'transform 0.3s ease'
    });
});

// Timeline reveal animation
function revealTimelineItems() {
    $('.timeline__item').each(function() {
        const item = $(this);
        const rect = item[0].getBoundingClientRect();
        const inView = rect.top < $(window).height() - 80 && rect.bottom > 0;
        
        if (inView && !item.hasClass('revealed')) {
            item.addClass('revealed');
        }
    });
}

$(window).on('scroll', revealTimelineItems);

// Form validation
$('#contact-form').on('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    const name = $('#name').val().trim();
    const email = $('#email').val().trim();
    const message = $('#msg').val().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Clear previous errors
    $('.contactError').hide().text('');
    
    // Name validation
    if (name === '') {
        $('#nameError').text('Please enter your name.').show();
        isValid = false;
    } else if (name.length < 2) {
        $('#nameError').text('Name must be at least 2 characters.').show();
        isValid = false;
    }
    
    // Email validation
    if (email === '') {
        $('#emailError').text('Please enter your email.').show();
        isValid = false;
    } else if (!emailRegex.test(email)) {
        $('#emailError').text('Please enter a valid email address.').show();
        isValid = false;
    }
    
    // Message validation
    if (message === '') {
        $('#msgError').text('Please enter a message.').show();
        isValid = false;
    } else if (message.length < 10) {
        $('#msgError').text('Message must be at least 10 characters.').show();
        isValid = false;
    }
    
    if (isValid) {
        // Show success message
        alert('✓ Message sent successfully!\n\nThank you for reaching out. I will get back to you soon.');
        $('#contact-form')[0].reset();
    }
});

// Section reveal animation
function revealSections() {
    $('section').each(function() {
        const section = $(this);
        const rect = section[0].getBoundingClientRect();
        const inView = rect.top < $(window).height() - 100 && rect.bottom > 0;
        
        if (inView && !section.hasClass('revealed')) {
            section.addClass('revealed');
        }
    });
}

// Render projects dynamically from external file
function renderProjects() {
    const $projectsGrid = $('#projectsGrid');
    $projectsGrid.empty();
    
    // Check if projectsData exists (from external file)
    if (typeof projectsData === 'undefined') {
        console.error('projectsData is not defined! Make sure projects-data.js is loaded.');
        return;
    }
    
    projectsData.forEach(project => {
        const projectCard = `
            <div class="project-card">
                ${project.image ? `<div class="project-card__image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                </div>` : ''}
                <h3><i class="fas ${project.icon}" style="margin-right: 8px;"></i>${project.title}</h3>
                <p>${project.description}</p>
                <ul class="project-card__techs">
                    ${project.techs.map(tech => `<li>${tech}</li>`).join('')}
                </ul>
                <a href="${project.link}" target="_blank">
                    View Project <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        `;
        $projectsGrid.append(projectCard);
    });
}

// Add loading animation
function addLoadingAnimation() {
    $('.project-card').css('opacity', '0');
    setTimeout(() => {
        $('.project-card').css({
            'opacity': '1',
            'transition': 'opacity 0.5s ease'
        });
    }, 100);
}

// Initialize everything when document is ready
$(document).ready(function() {
    renderProjects();
    addLoadingAnimation();
    revealTimelineItems();
    revealSections();
    
    // Trigger initial scroll events
    $(window).trigger('scroll');
    
    // Add a small delay to ensure all elements are loaded
    setTimeout(() => {
        $(window).trigger('scroll');
    }, 100);
});

// Debounced scroll handler for better performance
let scrollTimeout;
$(window).on('scroll', function() {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        revealSections();
        revealTimelineItems();
    }, 50);
});

// Handle form input focus effects
$('.contactGroup input, .contactGroup textarea').on('focus', function() {
    $(this).parent().find('label').css('color', 'var(--acnt-color)');
}).on('blur', function() {
    $(this).parent().find('label').css('color', '');
});

// Smooth page load
$(window).on('load', function() {
    $('body').css('opacity', '0');
    setTimeout(() => {
        $('body').css({
            'opacity': '1',
            'transition': 'opacity 0.5s ease'
        });
    }, 50);
});