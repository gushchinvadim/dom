document.addEventListener('DOMContentLoaded', () => {
    // Находим все ротаторы на странице
    const rotators = document.querySelectorAll('.rotator');

    rotators.forEach(rotator => {
        let currentCase = rotator.querySelector('.rotator__case_active');
        let intervalId;

        // Функция смены активного элемента
        const rotate = () => {
            if (!currentCase) return;

            // Убираем активный класс у текущего
            currentCase.classList.remove('rotator__case_active');

            // Находим следующий элемент
            const nextCase = currentCase.nextElementSibling || rotator.firstElementChild;
            nextCase.classList.add('rotator__case_active');

            // Обновляем текущий
            currentCase = nextCase;

            // Получаем скорость и цвет из data-атрибутов
            const speed = parseInt(nextCase.dataset.speed, 10) || 1000;
            const color = nextCase.dataset.color || 'inherit';

            // Применяем цвет
            nextCase.style.color = color;

            // Очищаем предыдущий интервал и ставим новый с нужной задержкой
            if (intervalId) clearInterval(intervalId);
            intervalId = setInterval(rotate, speed);
        };

        // Запускаем первый раз вручную (чтобы не ждать первую задержку)
        if (currentCase) {
            const initialSpeed = parseInt(currentCase.dataset.speed, 10) || 1000;
            const initialColor = currentCase.dataset.color || 'inherit';
            currentCase.style.color = initialColor;
            intervalId = setInterval(rotate, initialSpeed);
        }
    });
});