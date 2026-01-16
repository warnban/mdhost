// Gallery slider functionality

document.addEventListener('DOMContentLoaded', () => {
    
    // Инициализация всех слайдеров
    const sliders = document.querySelectorAll('.gallery-slider');
    
    sliders.forEach(slider => {
        initSlider(slider);
    });
    
    function initSlider(slider) {
        const wrapper = slider.querySelector('.gallery-slider-wrapper');
        const slides = wrapper.querySelectorAll('.gallery-slide');
        const prevBtn = slider.querySelector('.gallery-slider-prev');
        const nextBtn = slider.querySelector('.gallery-slider-next');
        
        if (!slides.length) return;
        
        let currentIndex = 0;
        let autoPlayInterval = null;
        const autoPlayDelay = 5000; // 5 секунд
        
        // Показываем первый слайд
        slides[0].classList.add('active');
        
        // Функция для показа слайда
        function showSlide(index) {
            // Убираем активный класс со всех слайдов
            slides.forEach(slide => {
                slide.classList.remove('active');
            });
            
            // Добавляем активный класс текущему слайду
            if (slides[index]) {
                slides[index].classList.add('active');
            }
            
        }
        
        // Функция для следующего слайда
        function nextSlide() {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
            resetAutoPlay();
        }
        
        // Функция для предыдущего слайда
        function prevSlide() {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(currentIndex);
            resetAutoPlay();
        }
        
        // Обработчики для кнопок
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                nextSlide();
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                prevSlide();
            });
        }
        
        // Автопрокрутка
        function startAutoPlay() {
            autoPlayInterval = setInterval(() => {
                nextSlide();
            }, autoPlayDelay);
        }
        
        function stopAutoPlay() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
                autoPlayInterval = null;
            }
        }
        
        function resetAutoPlay() {
            stopAutoPlay();
            startAutoPlay();
        }
        
        // Останавливаем автопрокрутку при наведении на слайдер
        slider.addEventListener('mouseenter', stopAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
        
        
        // Навигация с клавиатуры
        slider.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
            }
        });
        
        // Запускаем автопрокрутку
        startAutoPlay();
        
        // Обработка ошибок загрузки изображений
        wrapper.querySelectorAll('.gallery-slide-image').forEach(img => {
            img.addEventListener('error', function() {
                const slide = this.closest('.gallery-slide');
                if (slide) {
                    slide.style.display = 'none';
                }
            });
        });
    }
    
    // Обработка кнопок видео и 3D тура
    const videoModal = document.getElementById('galleryVideoModal');
    const videoModalClose = document.getElementById('galleryVideoModalClose');
    const videoPlayer = document.getElementById('galleryVideoPlayer');
    const iframe3DModal = document.getElementById('gallery3DModal');
    const iframe3DModalClose = document.getElementById('gallery3DModalClose');
    const iframe3D = document.getElementById('gallery3DIframe');
    
    // Обработка кнопки "Смотреть видео"
    document.querySelectorAll('.gallery-btn-video').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const videoSrc = btn.getAttribute('data-video-src');
            if (videoSrc && videoPlayer) {
                // Останавливаем текущее видео
                videoPlayer.pause();
                videoPlayer.currentTime = 0;
                
                // Удаляем старые source элементы
                const oldSources = videoPlayer.querySelectorAll('source');
                oldSources.forEach(source => source.remove());
                
                // Добавляем новые source элементы
                const source1 = document.createElement('source');
                source1.src = videoSrc;
                source1.type = 'video/quicktime';
                videoPlayer.appendChild(source1);
                
                const source2 = document.createElement('source');
                source2.src = videoSrc;
                source2.type = 'video/mp4';
                videoPlayer.appendChild(source2);
                
                // Загружаем новое видео
                videoPlayer.load();
                
                if (videoModal) {
                    videoModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            }
        });
    });
    
    // Обработка кнопки "3D тур"
    document.querySelectorAll('.gallery-btn-3d').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const iframeSrc = btn.getAttribute('data-iframe-src');
            if (iframeSrc && iframe3D) {
                iframe3D.src = iframeSrc;
                if (iframe3DModal) {
                    iframe3DModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            }
        });
    });
    
    // Закрытие модального окна видео
    function closeVideoModal() {
        if (videoPlayer) {
            videoPlayer.pause();
            videoPlayer.currentTime = 0;
        }
        if (videoModal) {
            videoModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    if (videoModalClose && videoModal) {
        videoModalClose.addEventListener('click', closeVideoModal);
        
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        });
    }
    
    // Закрытие модального окна 3D тура
    if (iframe3DModalClose && iframe3DModal) {
        iframe3DModalClose.addEventListener('click', () => {
            if (iframe3D) {
                iframe3D.src = '';
            }
            iframe3DModal.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        iframe3DModal.addEventListener('click', (e) => {
            if (e.target === iframe3DModal) {
                if (iframe3D) {
                    iframe3D.src = '';
                }
                iframe3DModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (videoModal && videoModal.classList.contains('active')) {
                closeVideoModal();
            }
            if (iframe3DModal && iframe3DModal.classList.contains('active')) {
                if (iframe3D) {
                    iframe3D.src = '';
                }
                iframe3DModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
    
    // Lightbox для полноэкранного просмотра (если нужно)
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    let currentImages = [];
    let currentIndex = 0;
    
    // Обработка клика по изображению в слайдере для открытия lightbox
    document.querySelectorAll('.gallery-slide-image').forEach(img => {
        img.addEventListener('click', () => {
            const slider = img.closest('.gallery-slider');
            const wrapper = slider.querySelector('.gallery-slider-wrapper');
            currentImages = Array.from(wrapper.querySelectorAll('.gallery-slide-image'));
            currentIndex = currentImages.indexOf(img);
            
            if (currentIndex === -1) {
                currentImages = [img];
                currentIndex = 0;
            }
            
            openLightbox(img.src, img.alt);
        });
    });
    
    function openLightbox(src, alt) {
        if (!lightbox || !lightboxImage) return;
        
        lightboxImage.src = src;
        lightboxImage.alt = alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        updateLightboxButtons();
    }
    
    function closeLightbox() {
        if (!lightbox) return;
        
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function nextImage() {
        if (currentImages.length === 0) return;
        currentIndex = (currentIndex + 1) % currentImages.length;
        const img = currentImages[currentIndex];
        if (lightboxImage) {
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
        }
        updateLightboxButtons();
    }
    
    function prevImage() {
        if (currentImages.length === 0) return;
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        const img = currentImages[currentIndex];
        if (lightboxImage) {
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
        }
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
    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
            closeLightbox();
        } else if (e.key === 'ArrowLeft' && lightbox && lightbox.classList.contains('active')) {
            prevImage();
        } else if (e.key === 'ArrowRight' && lightbox && lightbox.classList.contains('active')) {
            nextImage();
        }
    });
});
