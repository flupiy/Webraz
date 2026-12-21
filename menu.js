// Единое меню сайта. Подключается в <body> каждой страницы.
(function () {
    var menu = `
<header class="topbar">
  <details class="nav">
    <summary>Меню заданий <span class="chevron">▾</span></summary>
    <nav class="nav-panel">
      <section>
        <h3>Главная</h3>
        <a href="index.html">Главная страница</a>
      </section>
      <section>
        <h3>Киргизова · практические</h3>
        <a href="tablicy.html">№2 — Таблицы</a>
        <a href="zadanie_5.html">№5 — Динамический список</a>
      </section>
      <section>
        <h3>Киргизова · №9 — операторы и функции</h3>
        <a href="Ex4.html">Задание 1 — if: больше/равно</a>
        <a href="Ex5.html">Задание 2 — цикл for: линии</a>
        <a href="Ex6.html">Задание 3 — таблица степеней</a>
        <a href="Ex7.html">Задание 4 — массивы и slice()</a>
        <a href="Ex8.html">Задание 5 — перенаправление по браузеру</a>
        <a href="Ex1.html">Цель перенаправления: IE</a>
        <a href="Ex3.html">Цель перенаправления: другой браузер</a>
      </section>
      <section>
        <h3>Киргизова · №10 — события</h3>
        <a href="Ex9.html">Задание 1 — объект document</a>
        <a href="Ex10.html">Задание 2 — новое окно по ссылке</a>
        <a href="Ex11.html">Задание 3 — редирект через 5 секунд</a>
        <a href="Ex12.html">Задание 4 — confirm и цвет фона</a>
        <a href="Ex13.html">Задание 5 — картинка при наведении</a>
        <a href="Ex15.html">Задание 6 — проверка формы</a>
      </section>
      <section>
        <h3>Кох</h3>
        <a href="anketa.html">Лаб. 5 — анкета</a>
        <a href="uprazhnenie_15.html">Упражнение 15 — карта изображения</a>
        <a href="map5.html">Лаб. 6 — карта с горячими областями</a>
      </section>
      <section>
        <h3>Янцев</h3>
        <a href="k1.html">Задания 6.1–6.2 — эффекты с картинками</a>
      </section>
      <section>
        <h3>Самостоятельные задания</h3>
        <a href="kvadrat.html">9.11 — узор из таблицы</a>
        <a href="Список.html">16.11 — списки «Состав ПК»</a>
        <a href="svetofor.html">23.11 — светофор (ручной и авто)</a>
        <a href="Form.html">30.11 — форма «Заказ»</a>
        <a href="07.12.Вариант1.html">07.12 — Вариант 25. Тест по информатике</a>
        <a href="07.12.Вариант2.html">07.12 — Вариант 26. Слайд-шоу</a>
        <a href="Билет16.html">14.12 — Вариант 16.</a>
        <a href="Билет17.html">14.12 — Вариант 17.</a>
        <a href="Билет18.html">14.12 — Вариант 18.</a>
        <a href="rombs.html">21.12 — Ромбы</a>
      </section>
    </nav>
  </details>
</header>
<main class="page">
`;

    document.write(menu);

    document.addEventListener('DOMContentLoaded', function () {
        var here = decodeURIComponent(location.pathname.split('/').pop() || 'index.html').toLowerCase();
        var links = document.querySelectorAll('.nav-panel a');
        for (var i = 0; i < links.length; i++) {
            var target = decodeURIComponent(links[i].getAttribute('href')).toLowerCase();
            if (target === here) links[i].classList.add('active');
        }
    });
})();
