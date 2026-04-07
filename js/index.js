// toggleBtn - Dark/Light Mode
var html = document.documentElement;
var toggleBtn = document.querySelector("#theme-toggle-button");

toggleBtn.addEventListener("click", function () {
  html.classList.toggle("dark");

  if (html.classList.contains("dark")) {
    localStorage.setItem("themeMode", "dark");
  } else {
    localStorage.setItem("themeMode", "light");
  }
});

// Mobile Menu Button
var mobileMenuBtn = document.querySelector(".mobile-menu-btn");
var navLinks = document.querySelector(".nav-links");

mobileMenuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

// Highlight active when scrolling
window.addEventListener("scroll", function () {
  var links = document.querySelectorAll(".nav-links a");
  var i;

  for (i = 0; i < links.length; i++) {
    var link = links[i];
    var sectionId = link.getAttribute("href");
    var section = document.querySelector(sectionId);

    if (section) {
      if (
        window.scrollY >= section.offsetTop - 100 &&
        window.scrollY < section.offsetTop + section.offsetHeight
      ) {
        // Remove 'active' from all links
        var j;
        for (j = 0; j < links.length; j++) {
          links[j].classList.remove("active");
        }

        // Add 'active' to current link
        link.classList.add("active");
      }
    }
  }
});

// Scroll to Top
var btnScrollToTop = document.querySelector("#scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 200) {
    btnScrollToTop.classList.remove("opacity-0");
    btnScrollToTop.classList.remove("invisible");
  } else {
    btnScrollToTop.classList.add("opacity-0");
    btnScrollToTop.classList.add("invisible");
  }
});

btnScrollToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

//  Sidebar
var settingsToggle = document.querySelector("#settings-toggle");
var settingsSidebar = document.querySelector("#settings-sidebar");
var closeSettings = document.querySelector("#close-settings");

// Open settings
settingsToggle.addEventListener("click", function () {
  settingsSidebar.classList.remove("translate-x-full");
  settingsToggle.style.transform = "translateX(-20rem)";
});

// Close settings
closeSettings.addEventListener("click", function () {
  settingsSidebar.classList.add("translate-x-full");
  settingsToggle.style.transform = "translateX(0rem)";
});

// Close settings when clicking outside
document.addEventListener("click", function (e) {
  if (
    !settingsSidebar.contains(e.target) &&
    !settingsToggle.contains(e.target)
  ) {
    settingsSidebar.classList.add("translate-x-full");
    settingsToggle.style.transform = "translateX(0rem)";
  }
});

// Font Selection Buttons
var alexandriaFont = document.querySelector("#alexandriaFont");
var tajawalFont = document.querySelector("#tajawalFont");
var cairoFont = document.querySelector("#cairoFont");

// Tajawal font
function applyTajawal() {
  document.body.classList.add("font-tajawal");
  document.body.classList.remove("font-alexandria");
  document.body.classList.remove("font-cairo");

  tajawalFont.classList.add("active");
  alexandriaFont.classList.remove("active");
  cairoFont.classList.remove("active");

  localStorage.setItem("selectedFont", "tajawal");
}

tajawalFont.addEventListener("click", applyTajawal);

// Alexandria font
alexandriaFont.addEventListener("click", function () {
  document.body.classList.add("font-alexandria");
  document.body.classList.remove("font-tajawal");
  document.body.classList.remove("font-cairo");

  alexandriaFont.classList.add("active");
  tajawalFont.classList.remove("active");
  cairoFont.classList.remove("active");

  localStorage.setItem("selectedFont", "alexandria");
});

// Cairo font
cairoFont.addEventListener("click", function () {
  document.body.classList.add("font-cairo");
  document.body.classList.remove("font-tajawal");
  document.body.classList.remove("font-alexandria");

  cairoFont.classList.add("active");
  alexandriaFont.classList.remove("active");
  tajawalFont.classList.remove("active");

  localStorage.setItem("selectedFont", "cairo");
});

// Themes
var themeColors = document.querySelectorAll(".theme-colors");
var i;
for (i = 0; i < themeColors.length; i++) {
  themeColors[i].style.width = "3.125rem";
  themeColors[i].style.height = "3.125rem";
  themeColors[i].style.borderRadius = "50%";
  themeColors[i].style.cursor = "pointer";
  themeColors[i].style.display = "flex";
  themeColors[i].style.justifyContent = "center";
  themeColors[i].style.alignItems = "center";
  themeColors[i].style.border = "0.125rem solid #222e4bff";

  themeColors[i].classList.add(
    "transition-transform",
    "duration-300",
    "ease-in-out",
    "hover:scale-110"
  );
}

if (themeColors.length > 0) {
  themeColors[0].style.outline = "0.125rem solid #7263F3";
}

var themeOne = document.querySelector("#themeOne");
var themeTwo = document.querySelector("#themeTwo");
var themeThree = document.querySelector("#themeThree");
var themeFour = document.querySelector("#themeFour");
var themeFive = document.querySelector("#themeFive");
var themeSix = document.querySelector("#themeSix");

//  background gradients
themeOne.style.background = "linear-gradient(135deg, #6366f1, #8b5cf6)";
themeTwo.style.background = "linear-gradient(135deg, #ec4899, #f97316)";
themeThree.style.background = "linear-gradient(135deg, #10b981, #059669)";
themeFour.style.background = "linear-gradient(135deg, #3b82f6, #06b6d4)";
themeFive.style.background = "linear-gradient(135deg, #ef4444, #f43f5e)";
themeSix.style.background = "linear-gradient(135deg, #f59e0b, #ea580c)";

// Theme One
function applyThemeOne() {
  document.documentElement.style.setProperty("--color-primary", "#6366f1");
  document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");
  document.documentElement.style.setProperty("--color-accent", "#a855f7");
  localStorage.setItem("selectedTheme", "themeOne");

  for (i = 0; i < themeColors.length; i++) {
    themeColors[i].style.outline = "0";
  }
  themeOne.style.outline = "0.125rem solid #7263F3";
}
themeOne.addEventListener("click", applyThemeOne);

// Theme Two
themeTwo.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#ec4899");
  document.documentElement.style.setProperty("--color-secondary", "#f97316");
  document.documentElement.style.setProperty("--color-accent", "#fb923c");
  localStorage.setItem("selectedTheme", "themeTwo");

  for (i = 0; i < themeColors.length; i++) {
    themeColors[i].style.outline = "0";
  }
  themeTwo.style.outline = "0.125rem solid #F35E55";
});

// Theme Three
themeThree.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#10b981");
  document.documentElement.style.setProperty("--color-secondary", "#059669");
  document.documentElement.style.setProperty("--color-accent", "#34d399");
  localStorage.setItem("selectedTheme", "themeThree");

  for (i = 0; i < themeColors.length; i++) {
    themeColors[i].style.outline = "0";
  }
  themeThree.style.outline = "0.125rem solid #0AA775";
});

// Theme Four
themeFour.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#3b82f6");
  document.documentElement.style.setProperty("--color-secondary", "#06b6d4");
  document.documentElement.style.setProperty("--color-accent", "#22d3ee");
  localStorage.setItem("selectedTheme", "themeFour");

  for (i = 0; i < themeColors.length; i++) {
    themeColors[i].style.outline = "0";
  }
  themeFour.style.outline = "0.125rem solid #18A5E0";
});

// Theme Five
themeFive.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#ef4444");
  document.documentElement.style.setProperty("--color-secondary", "#f43f5e");
  document.documentElement.style.setProperty("--color-accent", "#fb7185");
  localStorage.setItem("selectedTheme", "themeFive");

  for (i = 0; i < themeColors.length; i++) {
    themeColors[i].style.outline = "0";
  }
  themeFive.style.outline = "0.125rem solid #F14152";
});

// Theme Six
themeSix.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#f59e0b");
  document.documentElement.style.setProperty("--color-secondary", "#ea580c");
  document.documentElement.style.setProperty("--color-accent", "#fbbf24");
  localStorage.setItem("selectedTheme", "themeSix");

  for (i = 0; i < themeColors.length; i++) {
    themeColors[i].style.outline = "0";
  }
  themeSix.style.outline = "0.125rem solid #EF770B";
});

window.addEventListener("DOMContentLoaded", function () {
  var savedMode = localStorage.getItem("themeMode");
  if (savedMode === "light") {
    html.classList.remove("dark");
  } else {
    html.classList.add("dark");
  }

  var savedFont = localStorage.getItem("selectedFont");
  if (savedFont === "tajawal") {
    applyTajawal();
  } else if (savedFont === "alexandria") {
    alexandriaFont.click();
  } else if (savedFont === "cairo") {
    cairoFont.click();
  }

  var savedTheme = localStorage.getItem("selectedTheme");
  if (savedTheme) {
    var themeButton = document.querySelector("#" + savedTheme);
    if (themeButton) {
      themeButton.click();
    }
  }
});

// Reset Settings
var resetSettings = document.querySelector("#reset-settings");
resetSettings.addEventListener("click", function () {
  applyTajawal();
  applyThemeOne();
  localStorage.removeItem("themeMode");
  localStorage.removeItem("selectedFont");
  localStorage.removeItem("selectedTheme");
  html.classList.add("dark");
});

// Portfolio Filter (Categories)
var filters = document.querySelectorAll(".portfolio-filter");
var items = document.querySelectorAll(".portfolio-item");
var defaultBtn = document.querySelector('[data-filter="all"]');
var defaultStyle = window.getComputedStyle(defaultBtn);

function applyActiveStyle(btn) {
  btn.style.background = defaultStyle.background;
  btn.style.color = defaultStyle.color;
  btn.style.boxShadow = defaultStyle.boxShadow;
  btn.style.border = defaultStyle.border;
}

function resetStyle(btn) {
  btn.style.background = "";
  btn.style.color = "";
  btn.style.boxShadow = "";
  btn.style.border = "";
}

for (i = 0; i < filters.length; i++) {
  filters[i].addEventListener("click", function () {
    var clickedBtn = this;
    var filterValue = clickedBtn.dataset.filter;

    var j;
    for (j = 0; j < filters.length; j++) {
      filters[j].classList.remove("active");
      filters[j].setAttribute("aria-pressed", "false");
      resetStyle(filters[j]);
    }

    clickedBtn.classList.add("active");
    clickedBtn.setAttribute("aria-pressed", "true");
    applyActiveStyle(clickedBtn);

    var k;
    for (k = 0; k < items.length; k++) {
      var item = items[k];
      item.style.opacity = "0";
      item.style.transform = "scale(0.8)";

      setTimeout(
        (function (currentItem) {
          return function () {
            if (
              filterValue === "all" ||
              currentItem.dataset.category === filterValue
            ) {
              currentItem.style.display = "block";
              currentItem.style.opacity = "1";
              currentItem.style.transform = "scale(1)";
            } else {
              currentItem.style.display = "none";
            }
          };
        })(item),
        200
      );
    }
  });
}
// the slider
var btnCards = document.querySelectorAll(".portfolio-filter");
var Cards = document.querySelectorAll(".portfolio-item");
var carouselCards = document.querySelector("#testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var prev = document.querySelector("#prev-testimonial");
var next = document.querySelector("#next-testimonial");
var dots = document.querySelectorAll(".carousel-indicator");
var current = 0;

function getVisibleCards() {
  if (window.innerWidth < 640) {
    return 1; // mobile
  } else if (window.innerWidth < 1024) {
    return 2; // tablet
  } else {
    return 3; // desktop
  }
}

// Move the carousel
function move() {
  var i = getVisibleCards();
  var percent = current * (100 / i);
  carouselCards.style.transform = "translateX(" + percent + "%)";
  updateActiveDot();
}

// Update active dot
function updateActiveDot() {
  var j;
  for (j = 0; j < dots.length; j++) {
    dots[j].classList.remove(
      "bg-accent",
      "bg-slate-400",
      "bg-slate-500",
      "dark:bg-slate-600",
      "scale-125"
    );
    dots[j].classList.add("bg-slate-400");
  }

  if (dots[current]) {
    dots[current].classList.remove("bg-slate-400", "dark:bg-slate-600");
    dots[current].classList.add("bg-accent", "scale-125");
  }
}

// Next button
next.addEventListener("click", function () {
  var i = getVisibleCards();
  current++;
  if (current > cards.length - i) {
    current = 0;
  }
  move();
});

// Previous button
prev.addEventListener("click", function () {
  var i = getVisibleCards();
  current--;
  if (current < 0) {
    current = cards.length - i;
  }
  move();
});

// Dots
var k;
for (k = 0; k < dots.length; k++) {
  dots[k].addEventListener(
    "click",
    (function (index) {
      return function () {
        current = index;
        move();
      };
    })(k)
  );
}

// Form
var customSelects = document.querySelectorAll(".custom-select-wrapper");
var i;
for (i = 0; i < customSelects.length; i++) {
  var wrapper = customSelects[i];
  var select = wrapper.querySelector(".custom-select");
  var options = wrapper.querySelector(".custom-options");
  var icon = select.querySelector("i");
  var selectedText = select.querySelector(".selected-text");
}