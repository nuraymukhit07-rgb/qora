(function () {
  'use strict';

  // Төменгі жақтағы жыл
  document.getElementById('year').textContent = new Date().getFullYear();

  // «qara» сөзі бойымен қозғалатын жарық
  var hero = document.getElementById('hero');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var userControlled = false;

  function setLight(x, y) {
    var r = hero.getBoundingClientRect();
    hero.style.setProperty('--x', (x - r.left) + 'px');
    hero.style.setProperty('--y', (y - r.top) + 'px');
  }

  hero.addEventListener('pointermove', function (e) {
    userControlled = true;
    setLight(e.clientX, e.clientY);
  });

  // Курсор болмаса (телефон) жарық өзі баяу жылжиды
  if (!reduce) {
    var t = 0;
    (function drift() {
      if (!userControlled) {
        t += 0.006;
        var r = hero.getBoundingClientRect();
        var x = r.width * (0.5 + 0.35 * Math.sin(t));
        var y = r.height * (0.35 + 0.15 * Math.cos(t * 1.3));
        hero.style.setProperty('--x', x + 'px');
        hero.style.setProperty('--y', y + 'px');
      }
      requestAnimationFrame(drift);
    })();
  }

  // Форма: «Тізімге жазылу»
  var form = document.getElementById('signup');
  var input = document.getElementById('email');
  var msg = document.getElementById('msg');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var value = input.value.trim();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!ok) {
      msg.textContent = 'Мекенжайды тексеріңіз: ол name@mail.com сияқты болуы керек.';
      msg.classList.add('error');
      input.focus();
      return;
    }

    // Мұнда жіберуді өз тарату сервисіңізге қосыңыз (fetch / форма).
    msg.classList.remove('error');
    msg.textContent = 'Сіз тізімдесіз. Тапсырыс ашылғанда жазамыз.';
    form.reset();
  });
})();

