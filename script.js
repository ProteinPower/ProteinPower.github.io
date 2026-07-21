// Global state
let themePreference = localStorage.getItem("themePreference") || "auto"
let currentTheme = localStorage.getItem("theme") || "light"
let currentLang = localStorage.getItem("language") || "ru"

// Функция определения темы по времени суток
function getAutoThemeByTime() {
  const hour = new Date().getHours()
  // Тёмная тема: 18:00 - 6:59 (вечер и ночь)
  // Светлая тема: 7:00 - 17:59 (утро и день)
  return (hour >= 18 || hour < 7) ? "dark" : "light"
}

// Добавляем эти переменные после currentTheme
const moonIcon = `
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
          d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
</svg>`;

const sunIcon = `
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
</svg>`;

const globeIcon = `
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>`;

// Load Header
async function loadHeader() {
  try {
    const response = await fetch('header.html', { cache: 'no-store' })
    if (!response.ok) throw new Error('Failed to load header')
    const headerHTML = await response.text()
    const headerPlaceholder = document.getElementById('header-placeholder')
    if (headerPlaceholder) {
      headerPlaceholder.innerHTML = headerHTML
    }
  } catch (error) {
    console.error('Error loading header:', error)
  }
}

// Load Footer
async function loadFooter() {
  try {
    const response = await fetch('footer.html', { cache: 'no-store' })
    if (!response.ok) throw new Error('Failed to load footer')
    const footerHTML = await response.text()
    const footerPlaceholder = document.getElementById('footer-placeholder')
    if (footerPlaceholder) {
      footerPlaceholder.innerHTML = footerHTML
    }
  } catch (error) {
    console.error('Error loading footer:', error)
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", async () => {
  await loadHeader()
  await loadFooter()
  applyHeaderVariant()
  initializeTheme()
  initializeLanguage()
  initializeNavigation()
  initializeAnimations()
  initializeMenu()
  initializeLightbox()
  initializeCaseLinkFollow()
  initializePhotoCycle()
  initializeScrollHint()
  initializeScrollProgress()
  initializeFloatingCta()
  initializeLetterWave()
  setActiveNavLink()
})

// Главная страница (нет data-case-*) — без шапки, только плавающие тема/язык.
// Внутренние страницы (кейсы, visuals) — полная шапка с расширенным Menu.
function applyHeaderVariant() {
  const isInnerPage = Boolean(document.body.dataset.caseRu)
  document.body.classList.toggle("is-inner-page", isInnerPage)
}

// Theme Management
function initializeTheme() {
  // Если режим авто - определяем тему по времени
  if (themePreference === "auto") {
    currentTheme = getAutoThemeByTime()
    localStorage.setItem("theme", currentTheme)
  }

  document.body.setAttribute("data-theme", currentTheme)
  updateThemeToggleButton()
}

function toggleTheme() {
  currentTheme = currentTheme === "light" ? "dark" : "light"
  document.body.setAttribute("data-theme", currentTheme)

  // Переключаем на ручной режим при первом клике
  themePreference = "manual"
  localStorage.setItem("themePreference", themePreference)
  localStorage.setItem("theme", currentTheme)

  updateThemeToggleButton()
}

function updateThemeToggleButton() {
  const themeButtons = document.querySelectorAll(".theme-toggle")
  themeButtons.forEach((button) => {
    button.innerHTML = currentTheme === "light" ? moonIcon : sunIcon
    button.setAttribute("aria-label", `Switch to ${currentTheme === "light" ? "dark" : "light"} theme`)
  })
}

//function updateThemeToggleButton() {
//  const themeButtons = document.querySelectorAll(".theme-toggle")
//  themeButtons.forEach((button) => {
//    button.textContent = currentTheme === "light" ? "🌙" : "☀️"
//    button.setAttribute("aria-label", `Switch to ${currentTheme === "light" ? "dark" : "light"} theme`)
//  })
//}

// Language Management
function initializeLanguage() {
  document.body.setAttribute("data-lang", currentLang)
  updateLanguageToggleButton()
  updatePageTitle()
  updateCvLink()
  updateBreadcrumb()
}

function toggleLanguage() {
  currentLang = currentLang === "ru" ? "en" : "ru"
  document.body.setAttribute("data-lang", currentLang)
  localStorage.setItem("language", currentLang)
  updateLanguageToggleButton()
  updatePageTitle()
  updateCvLink()
  updateBreadcrumb()
}

// Хлебная крошка в хедере: "Влад Тараканов / <Название кейса>".
// Название берётся из data-case-ru/data-case-en на <body> — так header.html остаётся общим для всех страниц.
function updateBreadcrumb() {
  const sep = document.getElementById("breadcrumbSep")
  const current = document.getElementById("breadcrumbCurrent")
  if (!sep || !current) return

  const caseTitle = currentLang === "ru" ? document.body.dataset.caseRu : document.body.dataset.caseEn

  if (caseTitle) {
    sep.hidden = false
    current.textContent = caseTitle
  } else {
    sep.hidden = true
    current.textContent = ""
  }
}

function updateCvLink() {
  const cvLinks = document.querySelectorAll(".cv-link")
  cvLinks.forEach((link) => {
    const cvHref = currentLang === "ru" ? link.dataset.cvRu : link.dataset.cvEn
    if (cvHref) {
      link.setAttribute("href", cvHref)
    }
  })
}

function updateLanguageToggleButton() {
  const langButtons = document.querySelectorAll(".lang-toggle")
  langButtons.forEach((button) => {
    //button.textContent = currentLang === "ru" ? "EN" : "RU"
     const langText = currentLang === "ru" ? "EN" : "RU";
    button.innerHTML = globeIcon + langText
    button.setAttribute("aria-label", `Switch to ${currentLang === "ru" ? "English" : "Russian"}`)
  })
}

function updatePageTitle() {
  const titles = {
    ru: "Влад Тараканов — Продуктовый дизайнер",
    en: "Vlad Tarakanov — Product Designer",
  }
  document.title = titles[currentLang]
}

// Navigation Management
function initializeNavigation() {
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        const offsetTop = target.offsetTop - 80 // Account for fixed header
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
        closeMenu()
      }
    })
  })

  // Navbar background on scroll
  let lastScrollY = window.scrollY
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar")
    const currentScrollY = window.scrollY

    // Hide/show navbar on scroll (optional)
    //if (currentScrollY > lastScrollY && currentScrollY > 200) {
    //  navbar.style.transform = "translateY(-100%)"
    //} else {
    //  navbar.style.transform = "translateY(0)"
    //}

    //lastScrollY = currentScrollY
    //updateActiveNavLink()
  })
}

// Функция удалена - используем только CSS-стили для фона navbar
// function updateNavbarBackground() {
//   const navbar = document.querySelector(".navbar")
//   const currentScrollY = window.scrollY
//
//   if (currentScrollY > 100) {
//     navbar.style.background = currentTheme === "light" ? "rgba(255, 255, 255, 0.98)" : "rgba(10, 10, 10, 0.98)"
//   } else {
//     navbar.style.background = currentTheme === "light" ? "rgba(255, 255, 255, 0.95)" : "rgba(10, 10, 10, 0.95)"
//   }
// }

function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  const navLinks = document.querySelectorAll(".sidebar-link")

  navLinks.forEach((link) => {
    link.classList.remove("active")
    const href = link.getAttribute("href")

    if (
      href === currentPage ||
      (currentPage === "index.html" && href === "#home") ||
      (currentPage === "" && href === "#home")
    ) {
      link.classList.add("active")
    }
  })
}

function updateActiveNavLink() {
  // Update active nav link based on scroll position
  const sections = document.querySelectorAll("section[id]")
  const navLinks = document.querySelectorAll('.sidebar-link[href^="#"]')
  const menuLinks = []

  let currentSection = ""
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100
    const sectionHeight = section.clientHeight
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id")
    }
  })

  // Обновляем активные ссылки в десктопном меню
  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active")
    }
  })

  // Обновляем активные ссылки в меню
  menuLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active")
    }
  })
}

// Popover Management (Site Menu + Contact popover)
function initializeMenu() {
  // Кнопки .menu-btn и .contact-btn уже вызывают toggle*() через inline onclick в разметке —
  // повторный addEventListener приводил бы к двойному вызову (открыть и тут же закрыть).

  // Закрываем поповер при клике на ссылку/контакт внутри него
  const popoverLinks = document.querySelectorAll(".popover a, .popover .site-menu-contact-row")
  popoverLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href")
      if (!href) return

      // Разбираем href относительно текущего location
      const url = new URL(href, location.href)

      // Если ссылка ведёт на тот же путь и содержит хэш — делаем плавную прокрутку по месту
      if (url.hash && url.pathname === location.pathname) {
        e.preventDefault()
        closeAllPopovers()

        const targetId = url.hash.slice(1)
        const targetElement = document.getElementById(targetId)
        if (targetElement) {
          // Даем время на закрытие/анимацию поповера и пересчет layout
          setTimeout(() => {
            const offsetTop = targetElement.offsetTop - 80 // учёт фиксированного хедера
            window.scrollTo({ top: offsetTop, behavior: "smooth" })
          }, 200)
        }
        return
      }

      // Если ссылка ведёт на другую страницу, не предотвращаем переход,
      // но закрываем поповер небольшим таймаутом, чтобы не блокировать тап.
      if (url.origin === location.origin) {
        setTimeout(() => closeAllPopovers(), 50)
      }
    })
  });

  // Закрытие по клику на бэкдроп
  const backdrop = document.getElementById("siteMenuBackdrop")
  if (backdrop) {
    backdrop.addEventListener("click", closeAllPopovers)
  }

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllPopovers()
    }
  })
}

function togglePopover(id) {
  const el = document.getElementById(id)
  if (!el) return

  if (el.classList.contains("active")) {
    closeAllPopovers()
  } else {
    closeAllPopovers()
    openPopover(id)
  }
}

function openPopover(id) {
  const el = document.getElementById(id)
  const backdrop = document.getElementById("siteMenuBackdrop")
  const trigger = document.querySelector(`[aria-controls="${id}"]`)

  if (el) {
    el.classList.add("active")
    backdrop?.classList.add("active")
    trigger?.setAttribute("aria-expanded", "true")

    // Контакт-поповер на мобилке получает тёмный overlay (см. CSS .contact-backdrop)
    if (id === "contactPopover") {
      backdrop?.classList.add("contact-backdrop")
    }

    // Меню в хедере всегда выравнивается по правому краю кнопки Menu,
    // а не по краю viewport — иначе на широких экранах (.nav-container центрирован) они разъезжаются
    if (id === "siteMenu" && trigger) {
      const rect = trigger.getBoundingClientRect()
      el.style.right = `${window.innerWidth - rect.right -15}px`
    }
  }
}

function closeAllPopovers() {
  document.querySelectorAll(".popover.active").forEach((el) => {
    el.classList.remove("active")
    document.querySelector(`[aria-controls="${el.id}"]`)?.setAttribute("aria-expanded", "false")
  })
  const backdrop = document.getElementById("siteMenuBackdrop")
  backdrop?.classList.remove("active")
  backdrop?.classList.remove("contact-backdrop")
}

// Глобальные функции для вызова из HTML
function toggleMenu() {
  togglePopover("siteMenu")
}

function toggleContact() {
  togglePopover("contactPopover")
}

// Копирование email в буфер обмена
function copyEmail(button) {
  const email = button.dataset.email
  const textEl = button.querySelector(".copy-email-text")
  if (!email || !textEl) return

  navigator.clipboard.writeText(email).then(() => {
    const original = textEl.textContent
    button.classList.add("copied")
    textEl.textContent = currentLang === "ru" ? "Скопировано" : "Copied"

    setTimeout(() => {
      textEl.textContent = original
      button.classList.remove("copied")
    }, 1500)
  }).catch(() => {})
}

////////




///////
// Lightbox (visuals.html) — с перелистыванием между картинками галереи
let lightboxImages = []
let lightboxIndex = 0

function initializeLightbox() {
  const lightbox = document.getElementById("lightbox")
  if (!lightbox) return

  lightboxImages = Array.from(document.querySelectorAll(".visual-item img"))
  lightboxImages.forEach((img, index) => {
    img.addEventListener("click", () => openLightbox(index))
  })

  const thumbsContainer = document.getElementById("lightboxThumbs")
  if (thumbsContainer) {
    lightboxImages.forEach((img, index) => {
      const thumb = document.createElement("img")
      thumb.className = "lightbox-thumb"
      thumb.src = img.src
      thumb.alt = img.alt || ""
      thumb.addEventListener("click", () => openLightbox(index))
      thumbsContainer.appendChild(thumb)
    })
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox()
  })

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return
    if (e.key === "Escape") closeLightbox()
    if (e.key === "ArrowLeft") lightboxPrev()
    if (e.key === "ArrowRight") lightboxNext()
  })
}

function openLightbox(index) {
  const lightbox = document.getElementById("lightbox")
  if (!lightbox || !lightboxImages.length) return

  lightboxIndex = index
  updateLightboxImage()
  lightbox.classList.add("active")
  document.body.style.overflow = "hidden"
}

function updateLightboxImage() {
  const lightboxImg = document.getElementById("lightboxImg")
  const img = lightboxImages[lightboxIndex]
  if (!lightboxImg || !img) return

  lightboxImg.src = img.src
  lightboxImg.alt = img.alt || ""

  document.querySelectorAll(".lightbox-thumb").forEach((thumb, index) => {
    thumb.classList.toggle("active", index === lightboxIndex)
  })
}

function lightboxPrev() {
  if (!lightboxImages.length) return
  lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length
  updateLightboxImage()
}

function lightboxNext() {
  if (!lightboxImages.length) return
  lightboxIndex = (lightboxIndex + 1) % lightboxImages.length
  updateLightboxImage()
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox")
  if (!lightbox) return

  lightbox.classList.remove("active")
  document.body.style.overflow = ""
}

// Кнопка "Смотреть кейс" следует за курсором внутри обложки (только на десктопе с точным указателем)
function initializeCaseLinkFollow() {
  const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches
  if (!isDesktop) return

  document.querySelectorAll(".hover-scale").forEach((wrap) => {
    const link = wrap.querySelector(".case-link")
    if (!link) return

    const position = (e) => {
      const rect = wrap.getBoundingClientRect()
      const linkRect = link.getBoundingClientRect()
      const halfW = linkRect.width / 2 || 40
      const halfH = linkRect.height / 2 || 16

      const x = Math.min(Math.max(e.clientX - rect.left, halfW), rect.width - halfW)
      const y = Math.min(Math.max(e.clientY - rect.top, halfH), rect.height - halfH)

      link.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
    }

    wrap.addEventListener("mouseenter", position)
    wrap.addEventListener("mousemove", position)
  })
}

// Фото в сайдбаре автоматически переключается по кругу; клик останавливает автопрокрутку и переходит в ручной режим (выбор сохраняется между визитами и темой/языком)
const PHOTO_CYCLE = ["v-brudda.png", "v-brains.png", "v-bubble.png", "v-normal.png"]
const PHOTO_AUTO_START_DELAY_MS = 2000
const PHOTO_AUTO_INTERVAL_MS = 2000

function initializePhotoCycle() {
  const img = document.querySelector(".sidebar-photo img")
  if (!img) return

  const saved = localStorage.getItem("sidebarPhoto")
  if (saved && PHOTO_CYCLE.includes(saved)) {
    img.setAttribute("src", saved)
  }

  const advance = () => {
    const current = img.getAttribute("src")
    const currentIndex = PHOTO_CYCLE.indexOf(current)
    const next = PHOTO_CYCLE[(currentIndex + 1) % PHOTO_CYCLE.length]
    img.setAttribute("src", next)
    return next
  }

  let autoTimer = null
  let autoInterval = null

  const stopAutoCycle = () => {
    if (autoTimer) clearTimeout(autoTimer)
    if (autoInterval) clearInterval(autoInterval)
    autoTimer = null
    autoInterval = null
  }

  const tick = () => {
    const next = advance()
    if (PHOTO_CYCLE.indexOf(next) === PHOTO_CYCLE.length - 1) {
      stopAutoCycle()
    }
  }

  if (!saved) {
    autoTimer = setTimeout(() => {
      tick()
      if (autoTimer !== null) {
        autoInterval = setInterval(tick, PHOTO_AUTO_INTERVAL_MS)
      }
    }, PHOTO_AUTO_START_DELAY_MS)
  }

  img.addEventListener("click", () => {
    stopAutoCycle()
    const next = advance()
    localStorage.setItem("sidebarPhoto", next)
  })
}

// Подсказка "Листайте вниз" на мобилке — прячется, как только пользователь реально начал скроллить
function initializeScrollHint() {
  const hint = document.querySelector(".scroll-hint")
  if (!hint) return

  const onScroll = () => {
    if (window.scrollY > 80) {
      hint.classList.add("hidden")
      window.removeEventListener("scroll", onScroll)
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true })
}

// Тонкая полоска прогресса скролла по странице (кейсы, кейс-страницы, visuals)
function initializeScrollProgress() {
  const bar = document.getElementById("scrollProgress")
  if (!bar) return

  const update = () => {
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
    bar.style.width = `${progress}%`
  }

  update()
  window.addEventListener("scroll", update, { passive: true })
  window.addEventListener("resize", update)
}

// Плавающая кнопка "Написать в TG" на кейсах — появляется, когда в вьюпорте видна секция "Следующий проект" (конец кейса)
function initializeFloatingCta() {
  const btn = document.querySelector(".floating-cta")
  const trigger = document.querySelector(".next-project")
  if (!btn || !trigger) return

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        btn.classList.toggle("visible", entry.isIntersecting)
      })
    },
    { threshold: 0.1 }
  )

  observer.observe(trigger)
}

// Буквы кнопки "Визуал"/"Visuals" оборачиваются в спаны для змейка-волны на hover (см. CSS .letter)
function initializeLetterWave() {
  document.querySelectorAll(".contact-btn, .sidebar-link-visuals").forEach((link) => {
    link.querySelectorAll(":scope > span").forEach((span) => {
      const text = span.textContent
      span.textContent = ""
      text.split("").forEach((char, index) => {
        const letter = document.createElement("span")
        letter.className = "letter"
        const delay = `${index * 30}ms`
        letter.style.transitionDelay = delay
        letter.style.animationDelay = delay
        letter.textContent = char
        span.appendChild(letter)
      })
    })
  })
}

// Animation Management
function initializeAnimations() {
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in")
        // Optional: Stop observing after animation
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(".card, .case-study, .expertise-card")

  animatedElements.forEach((element) => {
    observer.observe(element)
  })
}

// Utility Functions
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Performance optimization for scroll events
const debouncedScroll = debounce(() => {
  updateActiveNavLink()
}, 10)

window.addEventListener("scroll", debouncedScroll)

// Keyboard navigation support
document.addEventListener("keydown", (e) => {
  // Add keyboard shortcuts if needed
  if (e.ctrlKey || e.metaKey) {
    switch (e.key) {
      case "k":
        e.preventDefault()
        // Could add search functionality here
        break
    }
  }
})

// Error handling for missing elements
function safeQuerySelector(selector) {
  const element = document.querySelector(selector)
  if (!element) {
    console.warn(`Element not found: ${selector}`)
  }
  return element
}

// Initialize tooltips or other interactive elements
function initializeInteractiveElements() {
  // Add any additional interactive functionality here
  const skillTags = document.querySelectorAll(".skill-tag")
  skillTags.forEach((tag) => {
    tag.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px)"
    })

    tag.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })
}

// Call after DOM is loaded
document.addEventListener("DOMContentLoaded", initializeInteractiveElements)

window.toggleMenu = toggleMenu
window.toggleContact = toggleContact
window.toggleTheme = toggleTheme
window.toggleLanguage = toggleLanguage
window.copyEmail = copyEmail
window.closeLightbox = closeLightbox
window.lightboxPrev = lightboxPrev
window.lightboxNext = lightboxNext
