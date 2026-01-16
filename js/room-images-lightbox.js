document.addEventListener('DOMContentLoaded', () => {
    // Функция проверки, является ли устройство мобильным
    function isMobile() {
        return window.innerWidth <= 768;
    }
    
    // Не инициализируем lightbox на мобильных устройствах
    if (isMobile()) {
        return;
    }
    
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    if (!lightbox || !lightboxImage) return;
    
    let currentImages = [];
    let currentIndex = 0;
    
    // Находим все изображения в fast-img
    const allFastImages = Array.from(document.querySelectorAll('.hotel-fasts .fast-img img'));
    
    if (allFastImages.length === 0) return;
    
    // Обработчик клика на изображения (только на десктопе)
    allFastImages.forEach((img, index) => {
        const fastImg = img.closest('.fast-img');
        if (!fastImg) return;
        
        // Добавляем иконку лупы (только на десктопе)
        if (!fastImg.querySelector('.zoom-icon')) {
            const zoomIcon = document.createElement('div');
            zoomIcon.className = 'zoom-icon';
            zoomIcon.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11" cy="11" r="8" stroke="#000" stroke-width="2.5"/>
                    <path d="m21 21-4.35-4.35" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M11 8v6M8 11h6" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>
                </svg>
            `;
            fastImg.appendChild(zoomIcon);
        }
        
        // Обработчик клика на контейнер изображения (только на десктопе)
        fastImg.addEventListener('click', (e) => {
            // На мобильных устройствах не обрабатываем клик
            if (isMobile()) {
                return;
            }
            
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            
            // Получаем все изображения из текущей секции hotel-fasts
            const hotelFasts = fastImg.closest('.hotel-fasts');
            if (hotelFasts) {
                currentImages = Array.from(hotelFasts.querySelectorAll('.fast-img img'));
                currentIndex = currentImages.indexOf(img);
            } else {
                currentImages = [img];
                currentIndex = 0;
            }
            
            if (currentIndex === -1) {
                currentImages = [img];
                currentIndex = 0;
            }
            
            openLightbox(img.src, img.alt);
            return false;
        });
        
        // Обработчик клика на само изображение (только на десктопе)
        img.addEventListener('click', (e) => {
            // На мобильных устройствах не обрабатываем клик
            if (isMobile()) {
                return;
            }
            
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            
            const fastImg = img.closest('.fast-img');
            if (!fastImg) return false;
            
            const hotelFasts = fastImg.closest('.hotel-fasts');
            if (hotelFasts) {
                currentImages = Array.from(hotelFasts.querySelectorAll('.fast-img img'));
                currentIndex = currentImages.indexOf(img);
            } else {
                currentImages = [img];
                currentIndex = 0;
            }
            
            if (currentIndex === -1) {
                currentImages = [img];
                currentIndex = 0;
            }
            
            openLightbox(img.src, img.alt);
            return false;
        });
        
        // Предотвращаем переход по ссылке при клике на изображение (только на десктопе)
        const hotelFast = fastImg.closest('.hotel-fast');
        if (hotelFast && hotelFast.tagName === 'A') {
            hotelFast.addEventListener('click', (e) => {
                // На мобильных устройствах всегда разрешаем переход по ссылке
                if (isMobile()) {
                    return;
                }
                
                // Если клик был на изображении или его контейнере, открываем lightbox
                if (e.target.closest('.fast-img') || e.target === fastImg || e.target === img) {
                    e.preventDefault();
                    e.stopPropagation();
                    e.stopImmediatePropagation();
                    
                    const hotelFasts = fastImg.closest('.hotel-fasts');
                    if (hotelFasts) {
                        currentImages = Array.from(hotelFasts.querySelectorAll('.fast-img img'));
                        currentIndex = currentImages.indexOf(img);
                    } else {
                        currentImages = [img];
                        currentIndex = 0;
                    }
                    
                    if (currentIndex === -1) {
                        currentImages = [img];
                        currentIndex = 0;
                    }
                    
                    openLightbox(img.src, img.alt);
                    return false;
                }
                // Если клик был на тексте или цене, разрешаем переход по ссылке (не предотвращаем)
            }, true); // Используем capture phase для перехвата события раньше
        }
    });
    
    function openLightbox(src, alt) {
        lightboxImage.src = src;
        lightboxImage.alt = alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        updateLightboxButtons();
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function nextImage() {
        if (currentImages.length === 0) return;
        currentIndex = (currentIndex + 1) % currentImages.length;
        const img = currentImages[currentIndex];
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        updateLightboxButtons();
    }
    
    function prevImage() {
        if (currentImages.length === 0) return;
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        const img = currentImages[currentIndex];
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        updateLightboxButtons();
    }
    
    function updateLightboxButtons() {
        if (!lightboxPrev || !lightboxNext) return;
        
        if (currentImages.length <= 1) {
            lightboxPrev.style.display = 'none';
            lightboxNext.style.display = 'none';
        } else {
            lightboxPrev.style.display = 'flex';
            lightboxNext.style.display = 'flex';
        }
    }
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', prevImage);
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', nextImage);
    }
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        } else if (e.key === 'ArrowLeft' && lightbox.classList.contains('active')) {
            prevImage();
        } else if (e.key === 'ArrowRight' && lightbox.classList.contains('active')) {
            nextImage();
        }
    });
});
