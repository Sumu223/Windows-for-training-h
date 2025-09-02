/**
 * ملف JavaScript لتحسين تجاوب الموقع مع الأجهزة المختلفة
 * وإضافة وظائف تفاعلية إضافية
 */

document.addEventListener('DOMContentLoaded', function() {
    // تهيئة القائمة المتجاوبة
    initResponsiveMenu();
    
    // تهيئة التمرير السلس
    initSmoothScroll();
    
    // تهيئة الأسئلة الشائعة
    initFAQAccordion();
    
    // تهيئة مرشحات الدورات
    initCourseFilters();
    
    // تهيئة شرائح الشهادات
    initTestimonialsSlider();
    
    // تهيئة العدادات
    initCounters();
    
    // تهيئة الوضع المظلم
    initDarkMode();
    
    // تهيئة التحقق من النماذج
    initFormValidation();
    
    // تهيئة الصور الكسولة
    initLazyLoading();
});

/**
 * تهيئة القائمة المتجاوبة
 */
function initResponsiveMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
            
            // تغيير أيقونة القائمة
            if (this.innerHTML === '<i class="fas fa-bars"></i>') {
                this.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                this.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
        
        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', function(event) {
            if (nav.classList.contains('active') && 
                !nav.contains(event.target) && 
                !menuToggle.contains(event.target)) {
                nav.classList.remove('active');
                document.body.classList.remove('menu-open');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
        
        // إغلاق القائمة عند تغيير حجم النافذة
        window.addEventListener('resize', function() {
            if (window.innerWidth > 992 && nav.classList.contains('active')) {
                nav.classList.remove('active');
                document.body.classList.remove('menu-open');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }
}

/**
 * تهيئة التمرير السلس
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // إغلاق القائمة المتجاوبة إذا كانت مفتوحة
                const nav = document.querySelector('nav.active');
                const menuToggle = document.querySelector('.menu-toggle');
                
                if (nav && menuToggle) {
                    nav.classList.remove('active');
                    document.body.classList.remove('menu-open');
                    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
                
                // التمرير إلى العنصر المستهدف
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * تهيئة الأسئلة الشائعة
 */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', function() {
                // إغلاق جميع العناصر الأخرى
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // تبديل حالة العنصر الحالي
                item.classList.toggle('active');
            });
        }
    });
}

/**
 * تهيئة مرشحات الدورات
 */
function initCourseFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card');
    
    if (filterButtons.length && courseCards.length) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // إزالة الفلتر النشط
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // تنشيط الفلتر الحالي
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                
                // تطبيق الفلتر على البطاقات
                courseCards.forEach(card => {
                    if (filter === 'all') {
                        card.style.display = 'block';
                    } else {
                        if (card.classList.contains(filter)) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
            });
        });
    }
}

/**
 * تهيئة شرائح الشهادات
 */
function initTestimonialsSlider() {
    const slider = document.querySelector('.testimonials-slider');
    
    if (slider) {
        let isDown = false;
        let startX;
        let scrollLeft;
        
        // التمرير التلقائي
        let autoScrollInterval;
        
        function startAutoScroll() {
            autoScrollInterval = setInterval(() => {
                slider.scrollLeft += 2;
                
                // إعادة التمرير إلى البداية عند الوصول إلى النهاية
                if (slider.scrollLeft >= (slider.scrollWidth - slider.clientWidth)) {
                    slider.scrollLeft = 0;
                }
            }, 30);
        }
        
        function stopAutoScroll() {
            clearInterval(autoScrollInterval);
        }
        
        // بدء التمرير التلقائي
        startAutoScroll();
        
        // التعامل مع أحداث الماوس
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
            stopAutoScroll();
        });
        
        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.classList.remove('active');
            startAutoScroll();
        });
        
        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.classList.remove('active');
            startAutoScroll();
        });
        
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        });
        
        // التعامل مع أحداث اللمس
        slider.addEventListener('touchstart', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.touches[0].pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
            stopAutoScroll();
        }, { passive: true });
        
        slider.addEventListener('touchend', () => {
            isDown = false;
            slider.classList.remove('active');
            startAutoScroll();
        });
        
        slider.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            const x = e.touches[0].pageX - slider.offsetLeft;
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        }, { passive: true });
    }
}

/**
 * تهيئة العدادات
 */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    if (counters.length) {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    let count = 0;
                    const speed = Math.ceil(target / 100);
                    
                    const updateCount = () => {
                        if (count < target) {
                            count += speed;
                            counter.innerText = count;
                            setTimeout(updateCount, 10);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    
                    updateCount();
                    observer.unobserve(counter);
                }
            });
        }, options);
        
        counters.forEach(counter => {
            observer.observe(counter);
        });
    }
}

/**
 * تهيئة الوضع المظلم
 */
function initDarkMode() {
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    
    if (darkModeToggle) {
        // التحقق من تفضيلات المستخدم المحفوظة
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        
        // تطبيق الوضع المظلم إذا كان مفعلاً
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
        
        // تبديل الوضع المظلم عند النقر على الزر
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDark);
            
            // تغيير أيقونة الزر
            if (isDark) {
                this.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                this.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    }
}

/**
 * تهيئة التحقق من النماذج
 */
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            // إزالة رسائل الخطأ السابقة
            const errorMessages = form.querySelectorAll('.error-message');
            errorMessages.forEach(message => message.remove());
            
            // التحقق من الحقول المطلوبة
            requiredFields.forEach(field => {
                field.classList.remove('error');
                
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                    
                    // إضافة رسالة خطأ
                    const errorMessage = document.createElement('div');
                    errorMessage.className = 'error-message';
                    errorMessage.textContent = 'هذا الحقل مطلوب';
                    field.parentNode.appendChild(errorMessage);
                }
                
                // التحقق من صحة البريد الإلكتروني
                if (field.type === 'email' && field.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    
                    if (!emailRegex.test(field.value)) {
                        isValid = false;
                        field.classList.add('error');
                        
                        // إضافة رسالة خطأ
                        const errorMessage = document.createElement('div');
                        errorMessage.className = 'error-message';
                        errorMessage.textContent = 'يرجى إدخال بريد إلكتروني صحيح';
                        field.parentNode.appendChild(errorMessage);
                    }
                }
            });
            
            if (!isValid) {
                e.preventDefault();
            }
        });
    });
}

/**
 * تهيئة الصور الكسولة
 */
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        function lazyLoad() {
            lazyImages.forEach(img => {
                if (img.getBoundingClientRect().top <= window.innerHeight && 
                    img.getBoundingClientRect().bottom >= 0 && 
                    getComputedStyle(img).display !== 'none') {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
            });
            
            if (lazyImages.length === 0) { 
                document.removeEventListener('scroll', lazyLoad);
                window.removeEventListener('resize', lazyLoad);
                window.removeEventListener('orientationChange', lazyLoad);
            }
        }
        
        document.addEventListener('scroll', lazyLoad);
        window.addEventListener('resize', lazyLoad);
        window.addEventListener('orientationChange', lazyLoad);
    }
}