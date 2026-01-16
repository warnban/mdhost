// Reviews page functionality

document.addEventListener('DOMContentLoaded', function() {
    const reviewsList = document.querySelector('#reviewsList') || document.querySelector('.reviews-list');
    
    // Названия хостелов
    const hostelNames = {
        'ostrovityanova': 'M&D HOST на Островитянова',
        'leninsky': 'M&D HOST на Ленинском',
        'avtozavodsky': 'M&D HOST на Автозаводской',
        'avtozavodskaya': 'M&D HOST на Автозаводской' // для обратной совместимости
    };

    // Функция для экранирования HTML
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Функция для форматирования даты
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        });
    }

    // Функция для создания звезд рейтинга
    function createStarsHtml(rating) {
        return Array.from({ length: 5 }, (_, i) => {
            return i < rating ? '★' : '☆';
        }).join('');
    }

    // Функция для создания карточки отзыва
    function createReviewCard(review) {
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';
        
        // Применяем стили напрямую для гарантии отображения
        reviewCard.style.cssText = `
            background: #ffffff !important;
            border: 1px solid #e0e0e0 !important;
            border-radius: 12px !important;
            padding: 35px !important;
            margin-bottom: 30px !important;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06) !important;
            width: 100% !important;
            display: block !important;
            box-sizing: border-box !important;
        `;
        
        const starsHtml = createStarsHtml(review.rating);
        const formattedDate = formatDate(review.date);
        const hostelName = hostelNames[review.hostel] || review.hostel;

        reviewCard.innerHTML = `
            <div class="review-card-header" style="display: flex !important; justify-content: space-between !important; align-items: center !important; margin-bottom: 12px !important;">
                <div class="review-author" style="font-weight: 600 !important; font-size: 18px !important; color: #000000 !important; margin: 0 !important;">${escapeHtml(review.name)}</div>
                <div class="review-rating" style="font-size: 20px !important; color: #ffc107 !important; letter-spacing: 2px !important; margin: 0 !important;">${starsHtml}</div>
            </div>
            <div class="review-hostel" style="color: #666666 !important; font-size: 14px !important; margin-bottom: 15px !important; margin-top: 0 !important;">${escapeHtml(hostelName)}</div>
            <div class="review-text" style="color: #000000 !important; line-height: 1.6 !important; margin-bottom: 15px !important; margin-top: 0 !important; font-size: 16px !important;">${escapeHtml(review.text)}</div>
            <div class="review-date" style="color: #666666 !important; font-size: 14px !important; margin: 0 !important;">${formattedDate}</div>
        `;

        return reviewCard;
    }

    // Функция для загрузки и отображения отзывов
    function loadReviews() {
        fetch('data/reviews.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Не удалось загрузить отзывы');
                }
                return response.json();
            })
            .then(reviews => {
                // Удаляем сообщение о пустом списке, если оно есть
                const emptyMessage = reviewsList.querySelector('.reviews-empty');
                if (emptyMessage) {
                    emptyMessage.remove();
                }

                // Сортируем отзывы по дате (новые первыми)
                reviews.sort((a, b) => {
                    const dateA = new Date(a.date);
                    const dateB = new Date(b.date);
                    return dateB - dateA; // Сортировка по убыванию (новые первыми)
                });

                // Очищаем список и добавляем отзывы
                reviewsList.innerHTML = '';
                reviews.forEach(review => {
                    const reviewCard = createReviewCard(review);
                    reviewsList.appendChild(reviewCard);
                });
            })
            .catch(error => {
                console.error('Ошибка при загрузке отзывов:', error);
                // Если файл не найден или ошибка, показываем сообщение
                if (reviewsList && !reviewsList.querySelector('.reviews-empty')) {
                    reviewsList.innerHTML = `
                        <div class="reviews-empty">
                            <p>Пока нет отзывов. Будьте первым, кто оставит отзыв!</p>
                        </div>
                    `;
                }
            });
    }

    // Загружаем отзывы при загрузке страницы
    loadReviews();

    // Обработка формы добавления отзыва (если форма есть на странице)
    const ratingStars = document.getElementById('ratingStars');
    const ratingValue = document.getElementById('ratingValue');
    const reviewForm = document.getElementById('reviewForm');
    
    if (ratingStars && ratingValue && reviewForm) {
        const stars = ratingStars.querySelectorAll('.star');
        let currentRating = 0;
        
        if (stars.length > 0) {
            // Star rating functionality
            stars.forEach((star) => {
                // Click handler
                star.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    const rating = parseInt(this.getAttribute('data-rating'));
                    currentRating = rating;
                    ratingValue.value = rating;
                    updateStars(rating);
                });

                // Mouse enter handler for hover effect
                star.addEventListener('mouseenter', function() {
                    const rating = parseInt(this.getAttribute('data-rating'));
                    updateStars(rating);
                });
            });

            // Mouse leave handler to restore selected rating
            ratingStars.addEventListener('mouseleave', function() {
                updateStars(currentRating);
            });

            function updateStars(rating) {
                stars.forEach((star) => {
                    const starRating = parseInt(star.getAttribute('data-rating'));
                    if (starRating <= rating) {
                        star.classList.add('active');
                    } else {
                        star.classList.remove('active');
                    }
                });
            }

            // Form submission
            reviewForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (!ratingValue.value) {
                    alert('Пожалуйста, выберите оценку');
                    return;
                }

                const formData = new FormData(reviewForm);
                const name = formData.get('name');
                const hostel = formData.get('hostel');
                const rating = formData.get('rating');
                const reviewText = formData.get('review');

                // Создаем временный отзыв для отображения (не сохраняется в JSON)
                const tempReview = {
                    name: name,
                    rating: parseInt(rating),
                    date: new Date().toISOString().split('T')[0],
                    hostel: hostel,
                    text: reviewText
                };

                const reviewCard = createReviewCard(tempReview);
                
                // Удаляем сообщение о пустом списке, если оно есть
                const emptyMessage = reviewsList.querySelector('.reviews-empty');
                if (emptyMessage) {
                    emptyMessage.remove();
                }

                // Добавляем в начало списка
                reviewsList.insertBefore(reviewCard, reviewsList.firstChild);
                
                // Reset form
                reviewForm.reset();
                currentRating = 0;
                updateStars(0);
                
                alert('Спасибо за ваш отзыв! Он будет добавлен после модерации.');
            });
        }
    }
});
