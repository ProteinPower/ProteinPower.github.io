---
name: Владислав Тараканов — Портфолио продуктового дизайнера
description: Строгое техническое портфолио продуктового дизайнера на моно-сетке
colors:
  primary-bg: "#F6F6F6"
  secondary-bg: "#f0f0f0"
  text-primary: "#1a1a1a"
  text-secondary: "#555555"
  text-tertiary: "#959595"
  signal-blue: "#0066ff"
  border-color: "#e5e5e5"
  hover-bg: "#bababa"
  primary-bg-dark: "#0d0d0d"
  secondary-bg-dark: "#2c2c2c"
  text-primary-dark: "#ffffff"
  text-secondary-dark: "#cccccc"
  signal-green-dark: "#00ff88"
  border-color-dark: "#333333"
typography:
  display:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "clamp(2rem, 4vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
  headline:
    fontFamily: "Golos Text, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "normal"
  title:
    fontFamily: "Golos Text, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "normal"
  body:
    fontFamily: "Golos Text, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: "0.3px"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "22px"
    letterSpacing: "1px"
rounded:
  none: "1px"
  image: "16px"
  button: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "40px"
  xxl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "8px 24px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.button}"
    padding: "8px 24px"
  card:
    backgroundColor: "{colors.primary-bg}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.image}"
    padding: "24px"
  skill-tag:
    backgroundColor: "{colors.secondary-bg}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.button}"
    padding: "8px 16px"
---

# Design System: Владислав Тараканов — Портфолио продуктового дизайнера

## 1. Overview

**Creative North Star: "The Terminal Grid"**

Система строится вокруг ощущения инженерного инструмента, а не рекламной витрины: моно-шрифт JetBrains Mono для меток, навигации и заголовков, сдержанная нейтральная база (#F6F6F6 светлая / #0d0d0d тёмная) и один акцентный цвет — Signal Blue (#0066ff), который работает как курсор или ссылка в терминале, а не как декоративное пятно. Плотность контента высокая, воздуха ровно столько, сколько нужно для читаемости, а не для "воздушности" ради неё самой. Углы структурных блоков (карточки, изображения) мягко скруглены (16px), кнопки — полностью скруглены (pill, 999px); острый угол (1px) остаётся только у мелких служебных элементов (подчёркивание активной ссылки и т.п.).

Система осознанно отвергает: тёплый песочный SaaS-фон, игривые яркие цвета без функциональной причины, шаблонные приёмы agency-портфолио (градиент-текст, одинаковые карточные сетки, числовые эйбраны/маркеры в каждой секции).

**Key Characteristics:**
- Карточки и изображения — мягкое скругление 16px; кнопки — полный pill (999px)
- Моно-шрифт как язык интерфейсных меток и заголовков, гуманистический сан-сериф (Golos Text) — для основного текста
- Один акцентный цвет, используемый экономно — как сигнал интерактивности, а не украшение
- Плоские поверхности в покое; тень появляется только как реакция на hover/focus

## 2. Colors

Палитра нейтральная и техническая: два фоновых тона, три уровня текста и один сигнальный акцент — без вторичных или третичных ролей.

### Primary
- **Signal Blue** (#0066ff / dark: #00ff88): единственный акцентный цвет. Используется для ссылок, активных состояний навигации, ключевых чисел результатов, hover-обводок карточек. Экономность — часть его смысла: он не украшает, а сигнализирует «это интерактивно» или «это важно».

### Neutral
- **Canvas** (#F6F6F6 / dark: #0d0d0d): основной фон страницы (`--primary-bg`).
- **Surface** (#f0f0f0 / dark: #2c2c2c): фон вторичных блоков — карточек фич, экспертизы, тегов (`--secondary-bg`).
- **Ink** (#1a1a1a / dark: #ffffff): основной текст, заголовки (`--text-primary`).
- **Graphite** (#555555 / dark: #cccccc): вторичный текст, описания (`--text-secondary`).
- **Ash** (#959595): третичный текст — лейблы метаданных (`--text-teritary`).
- **Hairline** (#e5e5e5 / dark: #333333): границы карточек, разделители, нижняя граница навигации (`--border-color`).
- **Hover Wash** (#bababa / dark: #2a2a2a): фон hover-состояний интерактивных элементов (`--hover-bg`).

### Named Rules
**The One Signal Rule.** Signal Blue появляется только там, где что-то кликабельно, активно или является числовым результатом. Никогда — как фоновая заливка большой площади или декоративный элемент.

## 3. Typography

**Display Font:** JetBrains Mono (моно, с fallback monospace)
**Body Font:** Golos Text (с fallback sans-serif)
**Label/Mono Font:** JetBrains Mono — используется системно для навигации, лейблов, breadcrumb, футера

**Character:** Пара моно + гуманистический сан-сериф читается как «инженерный документ»: заголовки и интерфейсные метки говорят языком терминала/кода, основной текст остаётся мягким и читаемым на длинных абзацах.

### Hierarchy
- **Display** (700, clamp(2rem, 4vw, 2.5rem), JetBrains Mono): заголовки секций (`.section-title`).
- **Headline** (700, 28px, line-height 1.3, Golos Text): заголовки блоков кейсов (`.case-content h3`, `.main-content h3`).
- **Title** (600, 22px, line-height 32px, Golos Text): подзаголовки внутри проектных секций (`.project-section h2`).
- **Body** (400, 16px, line-height 1.47, letter-spacing 0.3px, Golos Text): основной текст кейсов, до 600px по ширине контейнера (`.project-section`).
- **Label** (500, 12px, uppercase, letter-spacing 1px, JetBrains Mono): метки метаданных (`.meta-label`, `.main-detail-label`, `.case-detail-label`).

### Named Rules
**The Mono-for-Structure Rule.** JetBrains Mono маркирует то, что является структурой интерфейса (навигация, лейблы, breadcrumb) — не прозу. Golos Text отвечает за всё, что читается абзацами.

## 4. Elevation

Система флат-по-умолчанию: в состоянии покоя все поверхности лежат вровень с фоном, без теней и без границ, кроме функциональных (карточки, разделители). Тень — это исключительно реакция на взаимодействие: она появляется на hover/focus и исчезает в покое, обозначая «этот элемент сейчас поднят под курсором», а не декоративный слой глубины.

### Shadow Vocabulary
- **Light** (`box-shadow: 0 4px 12px rgba(0,0,0,0.1)`, dark: `rgba(0,0,0,0.3)`): hover на ссылках, кнопке «Последние проекты», resume-кнопке.
- **Medium** (`box-shadow: 0 8px 25px rgba(0,0,0,0.15)`, dark: `rgba(0,0,0,0.4)`): hover на карточках (`.card`, `.cta-button`).
- **Heavy** (`box-shadow: 0 12px 30px rgba(0,0,0,0.2)`, dark: `rgba(0,0,0,0.5)`): зарезервирована для самых заметных приподнятых состояний; используется точечно.

### Named Rules
**The Flat-By-Default Rule.** Ничто не отбрасывает тень, пока пользователь не взаимодействует с элементом. Глубина — это ответ, а не декорация фона.

## 5. Components

### Buttons
- **Shape:** полностью скруглённый pill (`border-radius: 999px`) — единый стандарт для всех кнопок (`.contact-btn`, `.sidebar-link`, `.menu-btn`, `.cta-button`, `.theme-toggle`/`.lang-toggle`).
- **Primary:** `.cta-button` / `.contact-btn` — тёмная/акцентная заливка, контрастный текст.
- **Hover / Focus:** единый паттерн на всех кнопках — `opacity: 0.85` + `translateY(-1px)` (эталон — `.contact-btn:hover`).
- **Secondary / Ghost:** `.cta-secondary` / `.sidebar-link` — прозрачный фон, обводка Hairline, текст Ink; при hover заливается Hover Wash + тот же lift-эффект.

### Chips (Skill Tags)
- **Style:** фон Surface, текст Ink, `border-radius: 999px` (тот же pill-стандарт, что и у кнопок).
- **State:** статичные, без hover-эффекта (декоративная роль убрана намеренно).

### Cards / Containers / Images
- **Corner Style:** мягкое скругление `16px` (карточки, `.cover-image`, `.visual-item`, обложки, `.site-menu`/`.contact-popover` как поверхности).
- **Background:** Canvas (`--primary-bg`) для основных карточек, Surface (`--secondary-bg`) для фич-карточек и кейс-изображений без фото.
- **Shadow Strategy:** флат в покое, Medium на hover (см. Elevation).
- **Border:** 1px Hairline — используется как основной способ отделить карточку от фона (вместо тени).
- **Internal Padding:** 24–32px в зависимости от плотности контента.

### Navigation
- **Главная:** без шапки — только плавающие кнопки темы/языка (`.floating-controls`) в углу.
- **Внутренние страницы (кейсы, visuals):** фиксированная панель, полупрозрачный фон с `backdrop-filter: blur(40px)`, лого + breadcrumb («Влад Тараканов / Название кейса») + кнопка Menu.
- **Menu:** компактный поповер (не полноэкранный) со списком кейсов, Visuals, CV, контактами и темой/языком — по аналогии с меню-референсами (imbarinov.com).
- **Default/Hover/Active:** ссылки чёрные/белые (по теме) в покое, Signal Blue на hover и active.

## 6. Do's and Don'ts

### Do:
- **Do** использовать pill-скругление (999px) как правило по умолчанию для всех кнопок, 16px — для карточек/изображений.
- **Do** держать единый hover-паттерн (`opacity: 0.85` + `translateY(-1px)`) на всех интерактивных кнопках без исключений.
- **Do** резервировать Signal Blue (#0066ff) для интерактивных и результатных элементов; экономность — часть его роли.
- **Do** держать поверхности плоскими в покое; вводить тень только как реакцию на hover/focus.
- **Do** использовать JetBrains Mono для структурных/навигационных элементов и Golos Text для содержательного текста — не смешивать роли.
- **Do** соблюдать контраст текста ≥4.5:1 (крупный текст ≥3:1) и поддерживать `prefers-reduced-motion` для всех переходов.

### Don't:
- **Don't** использовать кричащий «SaaS-cream» шаблон: тёплый песочный фон, декоративные градиенты.
- **Don't** добавлять игривость и яркие цвета без функционального повода — палитра остаётся строгой и технической.
- **Don't** использовать шаблонные agency-приёмы: градиент-текст (`background-clip: text` с градиентом), одинаковые карточные сетки, числовые эйбраны/маркеры разделов в каждой секции.
- **Don't** смешивать радиусы — острый угол (1px) остаётся только у мелких служебных элементов (подчёркивание активной ссылки), не у кнопок/карточек.
- **Don't** держать декоративные тени в состоянии покоя — тень только на hover/focus.
