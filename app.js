(function () {
  const gh = 'https://github.com';
  const repo = gh + '/re5erv/silt';
  const releases = repo + '/releases';
  const setupUrl = releases + '/latest/download/SILT-Setup.exe';
  const devSite = 'https://reservdev.ru';

  document.getElementById('nav-repo').href = repo;
  document.getElementById('nav-releases').href = releases;
  document.getElementById('btn-source').href = repo;
  document.getElementById('btn-download').href = setupUrl;
  document.getElementById('footer-dev').href = devSite;

  const dict = {
    en: {
      title: 'Self-Building Program',
      tagline: 'The AI breaks things, SILT rolls them back.',
      subtitle: 'Free, open-source desktop safety harness that connects DeepSeek, Qwen, and Kimi web chats directly to a sandboxed folder on your PC. No API keys, no subscriptions.',
      dl: 'Download for Windows (SILT-Setup.exe)',
      src: 'Source Code on GitHub',
      meta: 'Windows 10/11 (x64) · Node.js not required · MIT License',
      f1_t: 'Sandbox with a Parachute',
      f1_d: 'All AI operations stay locked inside roof/. Automatic snapshots are created before every batch of edits so you can roll back in one step.',
      f2_t: 'JSON Repair & DSML Fallback',
      f2_d: 'Automatically fixes missing quotes, trailing commas, and unescaped code strings. Supports native DeepSeek <DSML> tags out of the box.',
      f3_t: 'Zero API Keys Needed',
      f3_d: 'Works directly through your existing web sessions for DeepSeek, Qwen, and Kimi, with isolated cookies and one-click context pasting.',
      f4_t: 'Security Gate & Autowork',
      f4_d: 'Every shell command passes through an in-app confirmation modal. Choose manual sending or human-paced Autowork (Slow, Norm, Fast).'
    },
    ru: {
      title: 'Self-Building Program',
      tagline: 'ИИ ломает, SILT откатывает.',
      subtitle: 'Бесплатная программа с открытым исходным кодом, которая подключает веб-чаты DeepSeek, Qwen и Kimi к изолированной папке на вашем ПК. Без API-ключей и подписок.',
      dl: 'Скачать для Windows (SILT-Setup.exe)',
      src: 'Исходный код на GitHub',
      meta: 'Windows 10/11 (x64) · Node.js не требуется · Лицензия MIT',
      f1_t: 'Песочница с парашютом',
      f1_d: 'Все действия ИИ заперты внутри папки roof/. Перед каждой серией правок сохраняется снимок, чтобы откатить проект в один шаг.',
      f2_t: 'Починка JSON и поддержка DSML',
      f2_d: 'Автоматически чинит забытые кавычки, лишние запятые и скобки. Понимает нативные теги DeepSeek <DSML> как запасной формат.',
      f3_t: 'Без API-ключей и подписок',
      f3_d: 'Работает напрямую через ваши обычные веб-чаты DeepSeek, Qwen и Kimi с изолированными сессиями и вставкой контекста в 1 клик.',
      f4_t: 'Окно безопасности и Autowork',
      f4_d: 'Любая команда проходит через окно подтверждения. Доступен ручной режим или автоотправка с настройкой скорости (Slow, Norm, Fast).'
    }
  };

  let lang = 'en';
  const btn = document.getElementById('lang-toggle');
  btn.addEventListener('click', () => {
    lang = lang === 'en' ? 'ru' : 'en';
    btn.textContent = lang === 'en' ? 'RU' : 'EN';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[lang][key]) el.textContent = dict[lang][key];
    });
  });
})();
