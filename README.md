Online Shopping — №3 — JS & DOM — User Account and Checkout

Файлы
index.html    - разметка: каталог, корзина, кабинет, история, оформление.
style.css     - оформление.
script.js     - логика и обработчики.
products.json - каталог из 9 товаров, единственный источник данных каталога.

Запуск
1. Открыть папку проекта в VS Code.
2. Установить расширение Live Server.
3. Правый клик по index.html → Open with Live Server.
4. Открывать всегда по одному адресу, обычно http://127.0.0.1:5500/index.html.

Учебные данные для проверки
Имя: Тест Тестович Тест
Email: test@example.com
Адрес доставки: Тестовая, 10
Способ оплаты: Debit или Credit

Хранение в браузере
os_profile - учебный профиль (name, email)
os_cart    - корзина (productId, quantity)
os_orders  - история заказов
Состояние входа не сохраняется: после перезагрузки нужно снова войти по email.
