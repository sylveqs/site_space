// Навигационное меню
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');
    const navLinks = document.querySelectorAll('.navbar-menu a');
    
    // Toggle mobile menu
    navbarToggle.addEventListener('click', function() {
        navbarMenu.classList.toggle('active');
        navbarToggle.innerHTML = navbarMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navbarMenu.classList.remove('active');
            navbarToggle.innerHTML = '<i class="fas fa-bars"></i>';
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Highlight active section in navigation
        const sections = document.querySelectorAll('section, header');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id') || 'home';
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}` || 
                (current === 'home' && link.getAttribute('href') === '#home')) {
                link.classList.add('active');
            }
        });
    });
    
    // Initialize
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }
    
    // Set home as active by default
    document.querySelector('.navbar-menu li:nth-child(2) a').classList.add('active');
});


// Countdown Timer
function updateCountdown() {
    // Дата вебинара: 1 мая 2026, 19:00 по МСК
    const webinarDate = new Date('May 1, 2026 19:00:00 GMT+03:00').getTime();
    const now = new Date().getTime();
    const timeLeft = webinarDate - now;
    
    // Если время вышло
    if (timeLeft < 0) {
        document.getElementById('countdown').innerHTML = '<div style="font-size: 1.5rem; font-weight: 700;">Вебинар уже состоялся! Следите за нашими новыми мероприятиями.</div>';
        return;
    }
    
    // Расчет дней, часов, минут, секунд
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    // Обновление элементов
    document.getElementById('days').innerHTML = days.toString().padStart(2, '0');
    document.getElementById('hours').innerHTML = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerHTML = seconds.toString().padStart(2, '0');
}

// Обновление таймера каждую секунду
setInterval(updateCountdown, 1000);
updateCountdown(); // Первый запуск

// Обработка формы регистрации
document.getElementById('webinarForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // В реальном приложении здесь был бы AJAX запрос к серверу
    // Для демо просто показываем сообщение об успехе
    
    // Получаем данные формы
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    // Скрываем форму и показываем сообщение об успехе
    document.getElementById('registrationForm').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';
    
    // Прокручиваем к сообщению об успехе
    document.getElementById('successMessage').scrollIntoView({behavior: 'smooth'});
    
    // В реальном приложении здесь можно отправить данные на сервер
    console.log('Регистрация на вебинар:', {name, email});
});

// Плавная прокрутка к якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Анимация при прокрутке
function checkScroll() {
    const elements = document.querySelectorAll('.section-title, .speaker-card, .registration-form');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.85) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Изначально скрываем элементы для анимации
document.querySelectorAll('.section-title, .speaker-card, .registration-form').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);