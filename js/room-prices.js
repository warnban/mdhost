// Структура: hotel_id -> room_id -> price
const ROOM_PRICES = {
    // Хостел на Островитянова (hotel_id: 13794)
    13794: {
        97396: '5 000',  // Улучшенный номер с кроватью king-size
        97399: '4 500',  // Улучшенный семейный номер
        97401: '1 300',  // Койко-место в 10-местном номере
        97398: '1 500',  // Койко-место в 6-местном номере для женщин
        97397: '1 400',  // Койко-место в 8-местном номере
        97400: '1 500'   // Койко-место в 6-местном номере для мужчин и женщин
    },
    // Хостел на Ленинском (hotel_id: 34992)
    34992: {
        228537: '3 900', // Уютный индивидуальный номер с двуспальной кроватью
        228536: '1 400', // Койко-место в 6-местном номере
        228539: '1 300', // Койко-место в 8-местном номере
        228538: '1 500', // Койко-место в 6-местном номере
        228540: '1 300', // Койко-место в 8-местном номере
        228541: '1 300', // Койко-место в 12-местном номере
        228542: '1 100', // Койко-место в 10-местном номере
        229522: '1 000', // Койко-место в 24-местном номере
        228543: '3 900', // Уютный индивидуальный номер
        228535: '1 000', // Уютный диван в 8-местном общем номере
        229523: '1 000'  // Уютный диван в 8-местном общем номере
    },
    // Хостел на Автозаводской (hotel_id: 46217)
    46217: {
        293471: '1 200', // Койко-место в 10-местном номере
        293146: '1 300', // Койко-место в 8-местном номере
        293147: '1 400', // Койко-место в 6-местном номере
        293423: '1 500', // Койко-место в 6-местном номере с санузлом
        '293490-1': '4 200', // Двухместный номер
        '293490-2': '4 500'  // Улучшенный двухместный номер
    }
};

// Валюта (можно менять для разных языков)
const CURRENCY = {
    ru: '₽',
    en: '₽'
};

// Получить цену номера
function getRoomPrice(hotelId, roomId) {
    // Поддерживаем как числовые, так и строковые ключи (для вариантов номеров)
    if (ROOM_PRICES[hotelId]) {
        // Сначала пробуем найти точное совпадение (строковый ключ)
        if (ROOM_PRICES[hotelId][roomId] !== undefined) {
            return ROOM_PRICES[hotelId][roomId];
        }
        // Пробуем найти по числовому ID (для обратной совместимости)
        const numericId = typeof roomId === 'string' && roomId.includes('-') 
            ? parseInt(roomId.split('-')[0]) 
            : parseInt(roomId);
        if (!isNaN(numericId) && ROOM_PRICES[hotelId][numericId] !== undefined) {
            return ROOM_PRICES[hotelId][numericId];
        }
    }
    return null;
}

// Инициализация цен на странице
function initRoomPrices(lang = 'ru') {
    const currency = CURRENCY[lang] || '₽';
    const priceButtons = document.querySelectorAll('.room-price-btn');
    
    priceButtons.forEach((button, index) => {
        const href = button.getAttribute('href');
        if (!href) return;
        
        // Парсим параметры из URL
        const urlParams = new URLSearchParams(href.split('?')[1] || '');
        const hotelId = urlParams.get('hotel_id');
        const roomType = urlParams.get('room-type');
        const beRoom = urlParams.get('be-room');
        let roomId = roomType || beRoom;
        
        // Проверяем data-атрибут для уникальной идентификации
        const dataRoomId = button.getAttribute('data-room-variant');
        if (dataRoomId) {
            roomId = `${roomId}-${dataRoomId}`;
        }
        
        if (hotelId && roomId) {
            const price = getRoomPrice(parseInt(hotelId), roomId);
            if (price) {
                const priceSpan = button.querySelector('.price-value');
                if (priceSpan) {
                    priceSpan.textContent = `${price} ${currency}`;
                }
            }
        }
    });
}

// Функция для извлечения числового значения цены из текста
function extractPrice(priceText) {
    if (!priceText) return 0;
    // Убираем все пробелы, символ ₽ и другие нецифровые символы, кроме цифр
    const cleaned = priceText.replace(/\s/g, '').replace(/₽/g, '').replace(/[^\d]/g, '');
    return parseInt(cleaned) || 0;
}

// Сортировка номеров по цене (от дешевых к дорогим)
function sortRoomsByPrice() {
    const hotelFastsContainers = document.querySelectorAll('.hotel-fasts');
    
    hotelFastsContainers.forEach(container => {
        const rooms = Array.from(container.querySelectorAll('.hotel-fast'));
        
        // Сортируем номера по цене
        rooms.sort((a, b) => {
            const priceA = a.querySelector('.fast-price');
            const priceB = b.querySelector('.fast-price');
            
            if (!priceA || !priceB) return 0;
            
            const priceValueA = extractPrice(priceA.textContent);
            const priceValueB = extractPrice(priceB.textContent);
            
            return priceValueA - priceValueB; // Сортировка по возрастанию
        });
        
        // Переставляем элементы в отсортированном порядке
        rooms.forEach(room => {
            container.appendChild(room);
        });
    });
}

// Автоматическая инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    const htmlLang = document.documentElement.lang || 'ru';
    initRoomPrices(htmlLang);
    
    // Сортируем номера по цене после загрузки страницы
    sortRoomsByPrice();
});
