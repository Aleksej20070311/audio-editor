document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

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

document.querySelectorAll('.feature-card, .hotkey-group, .req-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

const downloadBtn = document.getElementById('downloadBtn');

if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        const originalText = this.innerHTML;
        
        this.innerHTML = 'Подготовка к загрузке...';
        this.style.opacity = '0.7';
        this.style.cursor = 'default';
        
        setTimeout(() => {
            this.innerHTML = 'Загрузка началась!';
            this.style.background = 'linear-gradient(135deg, #00c853, #00e676)';
            this.style.opacity = '1';
            
            const link = document.createElement('a');
            link.href = 'Setup.exe';
            link.download = 'SoundEditor_Setup.exe';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            let count = localStorage.getItem('downloadCount') || 0;
            count = parseInt(count) + 1;
            localStorage.setItem('downloadCount', count);
            console.log('Total downloads: ' + count);
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.opacity = '1';
                this.style.background = '';
                this.style.cursor = 'pointer';
            }, 2000);
        }, 1000);
    });
}

const footerYear = document.querySelector('.footer-bottom p:first-child');
if (footerYear) {
    footerYear.innerHTML = '© 2024-' + new Date().getFullYear() + ' SoundEditor Pro. Все права защищены.';
}

console.log('Downloads: ' + (localStorage.getItem('downloadCount') || 0));