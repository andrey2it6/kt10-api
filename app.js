
class SPA {
    constructor() {
        // Контейнер для контента
        this.appContainer = document.getElementById('app');
        
        // Определение всех страниц приложения
        this.pages = {
            home: this.getHomePage(),
            about: this.getAboutPage(),
            contacts: this.getContactsPage()
        };
        
        // Инициализация приложения
        this.init();
    }

    /**
     * Инициализация приложения
     */
    init() {
        // Обработка кликов по ссылкам навигации
        this.setupNavigation();
        
        // Обработка кнопок "Назад" и "Вперёд" браузера
        this.setupPopState();
        
        // Загрузка начальной страницы на основе текущего URL
        this.loadPageFromURL();
    }

    /**
     * Настройка обработчиков для навигационных ссылок
     */
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault(); // Предотвращаем стандартное поведение ссылки
                
                const page = link.getAttribute('data-page');
                const url = link.getAttribute('href');
                
                // Переход на выбранную страницу
                this.navigateTo(page, url);
            });
        });
    }

    /**
     * Настройка обработчика для кнопок "Назад/Вперёд" браузера
     */
    setupPopState() {
        window.addEventListener('popstate', (e) => {
            // Получаем страницу из состояния или определяем по URL
            const page = e.state ? e.state.page : this.getPageFromURL();
            this.loadPage(page);
        });
    }

    /**
     * Навигация на указанную страницу
     * @param {string} page - Название страницы
     * @param {string} url - URL для адресной строки
     */
    navigateTo(page, url) {
        // Добавляем запись в историю браузера
        history.pushState({ page: page }, '', url);
        
        // Загружаем контент страницы
        this.loadPage(page);
    }

    /**
     * Загрузка контента страницы
     * @param {string} page - Название страницы
     */
    loadPage(page) {
        // Проверяем, существует ли страница
        if (!this.pages[page]) {
            page = 'home'; // Если страница не найдена, загружаем главную
        }
        
        // Обновляем контент
        this.appContainer.innerHTML = this.pages[page];
        
        // Обновляем активный пункт меню
        this.updateActiveNavLink(page);
        
        // Если это страница контактов, настраиваем обработчик формы
        if (page === 'contacts') {
            this.setupContactForm();
        }
    }

    /**
     * Обновление активного пункта меню
     * @param {string} page - Название активной страницы
     */
    updateActiveNavLink(page) {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            if (link.getAttribute('data-page') === page) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    /**
     * Определение страницы на основе текущего URL
     * @returns {string} - Название страницы
     */
    getPageFromURL() {
        const path = window.location.pathname;
        
        if (path === '/' || path === '/index.html') {
            return 'home';
        } else if (path === '/about') {
            return 'about';
        } else if (path === '/contacts') {
            return 'contacts';
        }
        
        return 'home'; // По умолчанию
    }

    /**
     * Загрузка страницы на основе текущего URL
     */
    loadPageFromURL() {
        const page = this.getPageFromURL();
        
        // Устанавливаем начальное состояние
        history.replaceState({ page: page }, '', window.location.pathname);
        
        // Загружаем страницу
        this.loadPage(page);
    }

    /**
     * Настройка обработчика формы контактов
     */
    setupContactForm() {
        const form = document.getElementById('contact-form');
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                // Здесь можно добавить отправку данных на сервер
                alert(`Спасибо, ${name}! Ваше сообщение отправлено.\n\nEmail: ${email}\nСообщение: ${message}`);
                
                // Очистка формы
                form.reset();
            });
        }
    }

    /**
     * Контент главной страницы
     * @returns {string} - HTML контент
     */
    getHomePage() {
        return `
            <div class="page-content">
                <h2>Добро пожаловать!</h2>
                <p>Это одностраничное приложение (SPA), созданное с использованием чистого JavaScript и History API.</p>
                <p>Приложение демонстрирует следующие возможности:</p>
                <ul>
                    <li>Навигация между страницами без перезагрузки</li>
                    <li>Изменение URL в адресной строке браузера</li>
                    <li>Корректная работа кнопок "Назад" и "Вперёд"</li>
                    <li>Современный и адаптивный дизайн</li>
                </ul>
                <p>Используйте навигационное меню выше для перехода между разделами.</p>
                
                <div class="features" style="margin-top: 3rem;">
                    <div class="feature-card">
                        <h3>⚡ Быстро</h3>
                        <p>Мгновенная загрузка страниц без перезагрузки</p>
                    </div>
                    <div class="feature-card">
                        <h3>🎨 Красиво</h3>
                        <p>Современный дизайн с плавными анимациями</p>
                    </div>
                    <div class="feature-card">
                        <h3>📱 Адаптивно</h3>
                        <p>Отлично работает на всех устройствах</p>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Контент страницы "О нас"
     * @returns {string} - HTML контент
     */
    getAboutPage() {
        return `
            <div class="page-content">
                <h2>О нас</h2>
                <p>Это демонстрационное одностраничное приложение, созданное для изучения работы с History API.</p>
                
                <h3 style="color: #764ba2; margin-top: 2rem; margin-bottom: 1rem;">Технологии</h3>
                <p>В проекте использованы следующие технологии:</p>
                <ul>
                    <li><strong>HTML5</strong> - для структуры страницы</li>
                    <li><strong>CSS3</strong> - для стилизации и анимаций</li>
                    <li><strong>JavaScript (ES6+)</strong> - для логики приложения</li>
                    <li><strong>History API</strong> - для управления навигацией</li>
                </ul>
                
                <h3 style="color: #764ba2; margin-top: 2rem; margin-bottom: 1rem;">Особенности</h3>
                <div class="features">
                    <div class="feature-card">
                        <h3>Объектно-ориентированный подход</h3>
                        <p>Код организован в виде класса SPA для удобства поддержки</p>
                    </div>
                    <div class="feature-card">
                        <h3>History API</h3>
                        <p>Использование pushState и popstate для навигации</p>
                    </div>
                    <div class="feature-card">
                        <h3>Чистый код</h3>
                        <p>Подробные комментарии и понятная структура</p>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Контент страницы "Контакты"
     * @returns {string} - HTML контент
     */
    getContactsPage() {
        return `
            <div class="page-content">
                <h2>Контакты</h2>
                <p>Свяжитесь с нами, заполнив форму ниже:</p>
                
                <form id="contact-form" class="contact-form">
                    <div class="form-group">
                        <label for="name">Ваше имя:</label>
                        <input type="text" id="name" name="name" required placeholder="Введите ваше имя">
                    </div>
                    
                    <div class="form-group">
                        <label for="email">Email:</label>
                        <input type="email" id="email" name="email" required placeholder="example@mail.com">
                    </div>
                    
                    <div class="form-group">
                        <label for="message">Сообщение:</label>
                        <textarea id="message" name="message" required placeholder="Введите ваше сообщение"></textarea>
                    </div>
                    
                    <button type="submit" class="btn-submit">Отправить сообщение</button>
                </form>
                
                <div style="margin-top: 3rem;">
                    <h3 style="color: #764ba2; margin-bottom: 1rem;">Другие способы связи</h3>
                    <p><strong>Email:</strong> info@myspa.com</p>
                    <p><strong>Телефон:</strong> +7 (999) 123-45-67</p>
                    <p><strong>Адрес:</strong> г. Москва, ул. Примерная, д. 1</p>
                </div>
            </div>
        `;
    }
}

// Инициализация приложения после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    new SPA();
});
