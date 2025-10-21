// Smooth scrolling for navigation
document.querySelectorAll('.nav-button').forEach(button => {
    button.addEventListener('click', function() {
        const target = this.getAttribute('data-target');
        const section = document.getElementById(target);
        
        if (section) {
            section.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Hero carousel indicators
let currentSlide = 0;
const indicators = document.querySelectorAll('.indicator');
const slides = [
    {
        subtitle: 'Lorem ipsum dolor sit amet',
        title: 'LOREM IPSUM DOLOR SIT AMET',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=760&fit=crop'
    },
    {
        subtitle: 'Consectetur adipiscing elit',
        title: 'CONSECTETUR ADIPISCING ELIT',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&h=760&fit=crop'
    },
    {
        subtitle: 'Sed do eiusmod tempor',
        title: 'SED DO EIUSMOD TEMPOR',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=760&fit=crop'
    }
];

// Update hero content
function updateHeroSlide(index) {
    const hero = document.querySelector('.hero');
    const subtitle = document.querySelector('.hero-subtitle');
    const title = document.querySelector('.hero-title');
    
    // Update background
    hero.style.background = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${slides[index].image}') center/cover`;
    
    // Update text with fade effect
    subtitle.style.opacity = '0';
    title.style.opacity = '0';
    
    setTimeout(() => {
        subtitle.textContent = slides[index].subtitle;
        title.textContent = slides[index].title;
        subtitle.style.opacity = '1';
        title.style.opacity = '1';
    }, 300);
    
    // Update indicators
    indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });
    
    currentSlide = index;
}

// Add transition styles
document.querySelector('.hero-subtitle').style.transition = 'opacity 0.3s';
document.querySelector('.hero-title').style.transition = 'opacity 0.3s';

// Auto slide every 5 seconds
let autoSlide = setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateHeroSlide(currentSlide);
}, 5000);

// Click indicators
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        clearInterval(autoSlide);
        updateHeroSlide(index);
        
        // Restart auto slide
        autoSlide = setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            updateHeroSlide(currentSlide);
        }, 5000);
    });
});

// Form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const message = this.querySelector('textarea').value;
    
    if (name && email && phone && message) {
        alert('메시지가 전송되었습니다!\n\n이름: ' + name + '\n이메일: ' + email + '\n전화: ' + phone);
        this.reset();
    } else {
        alert('모든 필드를 입력해주세요.');
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.about-card, .portfolio-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.9)';
        header.style.padding = '20px 0';
        header.style.transition = 'all 0.3s';
    } else {
        header.style.background = 'transparent';
        header.style.padding = '68px 0 20px';
    }
});

// Portfolio item hover effect
document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.transition = 'transform 0.3s';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Console log for debugging
console.log('Portfolio website loaded successfully!');
console.log('순수 HTML, CSS, JavaScript로 구현되었습니다.');
