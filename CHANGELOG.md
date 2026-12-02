# Изменения

## 0.2.0 — 2026-12-02

- Виджеты выбора сотрудников, фотографий, файлов и голосовой записи с отдельным оформлением мобильного приложения и веб-кабинета.
- Нативный выбор сотрудников и камера; запись голоса свайпом с остановкой при отпускании и очисткой при закрытии сервиса.
- Готовое поле поиска `s24-search` и широкие вкладки `variant="segmented"` с платформенными счётчиками.
- Компоненты `s24-info`, `s24-progress`, `s24-text-editor`; Info и TextEditor используют штатные нативные окна мобильного хоста.
- Документация, TypeScript/React-типы и примеры Storybook для всех новых сценариев.

Нативные действия требуют обновлённого хоста Synchra24. В автономном проекте передавайте список сотрудников и адаптер загрузки; локальные File не сохраняются автоматически. API существующих компонентов сохранён.

## 0.3.0

- `s24-sheet`: schema v1 for native content sheets with a web dialog fallback.
- Native form controls, sections, text, dividers, draft reset and fixed safe-area actions.
- Typed `show/close`, cancellation, validation and Storybook examples. Native host capability `nativeSheet:1` is required.
