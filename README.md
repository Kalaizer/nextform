# NEXTFORM — AI Product Designer

Современный адаптивный лендинг онлайн-курса новой профессии. Проект сделан на React, TypeScript и Vite без UI-фреймворков и готов к автоматической публикации на GitHub Pages.

## Возможности

- 14 содержательных секций и авторская CSS-графика;
- адаптивная вёрстка от 320 px;
- мобильное меню, аккордеоны программы и FAQ;
- переключатель полной оплаты и рассрочки;
- форма заявки с клиентской валидацией и имитацией API;
- анимации с поддержкой `prefers-reduced-motion`;
- SEO-мета-теги, Schema.org, Open Graph, favicon, robots и sitemap;
- доступная навигация с клавиатуры и видимые focus-состояния.

## Запуск

Требуется Node.js 20+.

```bash
pnpm install
pnpm run dev
```

Откройте адрес, который Vite покажет в терминале.

## Проверки и сборка

```bash
pnpm run lint
pnpm run build
pnpm run preview
```

Production-файлы появятся в `dist/`.

## Публикация на GitHub Pages

Workflow `.github/workflows/deploy.yml` запускается при каждом push в `main` и использует официальный механизм GitHub Pages Actions.

1. Откройте **Settings → Pages** в репозитории.
2. В **Build and deployment → Source** выберите **GitHub Actions**.
3. Отправьте изменения в `main` или запустите workflow вручную.

Vite использует относительные пути, поэтому CSS, JavaScript, favicon и Open Graph-изображение корректно работают из подпапки репозитория.

## Подключение формы к API

Функция отправки находится в `src/api.ts`. Замените имитацию задержки на `fetch` к CRM или своему backend, сохранив контракт `submitLead`.

---

Учебный концепт для портфолио. Имена, истории и продукт NEXTFORM вымышлены.
