# 🍭 Сладкий Рай — Магазин сладостей

Два варианта веб-приложения интернет-магазина сладостей:

## Структура

```
candy-shop/
├── react/          # React + Vite + TypeScript
└── angular/        # Angular (standalone components)
```

## React-версия (готова к запуску)

```bash
cd react
npm install
npm run dev
```

Откроется на http://localhost:5173

## Angular-версия

Чтобы запустить Angular-версию:

```bash
# Установи Angular CLI если ещё нет
npm install -g @angular/cli

# Создай проект и скопируй файлы
ng new candy-shop-angular --routing=false --style=css --standalone
# Затем замени файлы из папки angular/src/app/ на сгенерированные
cd candy-shop-angular
ng serve
```

Или используй готовые файлы `app.component.*` из папки `angular/src/app/`.

## Возможности

- Каталог из 6 сладостей
- Добавление в корзину
- Изменение количества
- Удаление товаров
- Подсчёт итоговой суммы
- Адаптивный дизайн
- Красивый розовый стиль

Приятного использования! 🍬
