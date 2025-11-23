# О реализации уведомлений (Senior)

## Цели

Надёжная и расширяемая система уведомлений с очередью, лимитом видимых элементов, управлением таймерами, паузой/резюмированием и изолированным рендерингом через портал.

## Архитектура

- Хранилище состояния — `NotificationsProvider` на основе `useReducer` (`src/notification/core/NotificationsContext.tsx`).
- Отдельные слои:
  - **Данные**: типы, редьюсер и API провайдера в `core/`.
  - **Представление**: `Notification` и список в портале.
- Изолированный рендер уведомлений через `createPortal` в контейнер `#notifications-root` (`src/notification/NotificationsPortal.tsx`).
- Контейнер создаётся безопасно в `main.tsx` (проверка наличия узла) и провайдер оборачивает `<App/>`.

## Типы и интерфейсы

- `NotificationType = 'success' | 'error'`.
- `NotificationOptions`: опции показа (сейчас `duration`).
- `NotificationItem`: `{ id, type, message, duration, remainingMs, paused }`.
- `NotificationsState`: `{ items, queue, maxVisible }`.
- `NotificationsContextValue` включает методы: `show`, `success`, `error`, `remove`, `clear`, `pause`, `resume`.

## Редьюсер и действия

- Действия: `ADD`, `REMOVE`, `CLEAR`, `PAUSE`, `RESUME`, `SET_MAX_VISIBLE`.
- Логика:
  - `ADD`: кладёт в `items`, либо в `queue`, если достигнут лимит.
  - `REMOVE`: удаляет из `items` и промотирует первый элемент из `queue`.
  - `PAUSE/RESUME`: отмечают состояние и корректируют `remainingMs`.
  - `CLEAR`: очищает `items` и `queue`.

## Таймеры и автозакрытие

- Таймеры хранятся в `Map<id, timeoutId>` внутри провайдера; время старта — в отдельном `Map`.
- При показе элемент получает `duration` и `remainingMs`.
- `schedule(item)` запускает `setTimeout` на `remainingMs` и планирует `remove(id)`.
- `pause(id)` вычисляет прошедшее время и обновляет `remainingMs`, очищая таймер.
- `resume(id)` перезапускает таймер на оставшееся время.

## Очередь и лимит

- `maxVisible` ограничивает количество одновременно показанных уведомлений (по умолчанию 5).
- При переполнении новые элементы складируются в `queue` и промотируются при освобождении места.

## Портал и контейнер

- `NotificationsPortal` рендерит список уведомлений в `#notifications-root` с `aria-live="polite"` и `aria-atomic="true"`.
- `main.tsx` создаёт контейнер один раз, если он отсутствует, и монтирует `<NotificationsProvider>` вокруг `<App/>`.

## UI/UX и доступность

- Компонент `Notification`: показывает `type` и `message`, кнопка закрытия `×`.
- Роль: `error` → `role="alert"`, `success` → `role="status"`.
- Пауза по `hover`: `onMouseEnter`/`onMouseLeave` вызывают `pause(id)`/`resume(id)`.

## API использования

- Вызов из компонентов:
  - `const { success, error, show, clear } = useNotifications()`.
  - `success('Saved', { duration: 3000 })`, `error('Failed')`.
- Управление: `remove(id)`, массово — `clear()`.

## Производительность

- Редьюсер минимизирует перерисовки; таймеры изолированы от React-цикла.
- Рендер списка — в портале, независим от дерева `<App/>`.

## Возможные расширения

- Приоритеты и каналы позиционирования (top-right, bottom-right, inline).
- Дедупликация и счётчик повторов.
- Прогресс-бар времени жизни и клавиатурные шорткаты (например, `Esc`).
- Конфигурирование `maxVisible` и политик `aria-live`.

## Как запустить

- `npm run dev` в папке `app-senior`.
- Открыть `http://localhost:5173` и проверить добавление/закрытие нескольких уведомлений, поведение очереди и паузы по наведению.
