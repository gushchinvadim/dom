function revealOnScroll() {
    const revealElements = document.querySelectorAll('.reveal');

    revealElements.forEach(element => {
        // Пропускаем, если уже активирован (чтобы не запускать таймер повторно)
        if (element.classList.contains('reveal_active')) {
            return;
        }

        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight && rect.bottom > 0) {
            // Задержка, 200 мс
            setTimeout(() => {
                // Проверяем снова — вдруг элемент ушёл из видимости за время задержки
                const r = element.getBoundingClientRect();
                if (r.top < windowHeight && r.bottom > 0) {
                    element.classList.add('reveal_active');
                }
            }, 200); //  задержка в миллисекундах
        }
    });
}

// Оптимизированный обработчик скролла
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            revealOnScroll();
            ticking = false;
        });
        ticking = true;
    }
});

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', revealOnScroll);