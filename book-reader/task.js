document.addEventListener('DOMContentLoaded', function () {
    const book = document.getElementById('book');

    // Обработчик размера шрифта 
    const fontSizeControls = document.querySelectorAll('.font-size');
    fontSizeControls.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Убираем активный класс у всех
            fontSizeControls.forEach(el => el.classList.remove('font-size_active'));
            // Ставим активный на текущий
            this.classList.add('font-size_active');

            // Убираем все классы размера у .book
            book.classList.remove('book_fs-small', 'book_fs-big');

            // Получаем размер из data-size
            const size = this.dataset.size;
            if (size === 'small') {
                book.classList.add('book_fs-small');
            } else if (size === 'big') {
                book.classList.add('book_fs-big');
            }
            // если size не задан — оставляем стандартный (без класса)
        });
    });

    // Обработчик для цвета текста 
    const textColorControls = document.querySelectorAll('.text_color_black, .text_color_gray, .text_color_whitesmoke');
    textColorControls.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Убираем активный класс у всех текстовых цветов
            document.querySelectorAll('[class*="text_color_"]').forEach(el => {
                el.classList.remove('color_active');
            });
            this.classList.add('color_active');

            // Убираем все классы цвета текста у .book
            book.classList.remove('book_color-black', 'book_color-gray', 'book_color-whitesmoke');

            // Применяем нужный класс
            const color = this.dataset.textColor;
            if (color) {
                book.classList.add(`book_color-${color}`);
            }
        });
    });

    // Обработчик для фона 
    const bgColorControls = document.querySelectorAll('.bg_color_black, .bg_color_gray, .bg_color_white');
    bgColorControls.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Убираем активный класс у всех фонов
            document.querySelectorAll('[class*="bg_color_"]').forEach(el => {
                el.classList.remove('color_active');
            });
            this.classList.add('color_active');

            // Убираем все классы фона у .book
            book.classList.remove('book_bg-black', 'book_bg-gray', 'book_bg-white');

            // Применяем нужный класс
            const bg = this.dataset.bgColor;
            if (bg) {
                book.classList.add(`book_bg-${bg}`);
            }
        });
    });
});