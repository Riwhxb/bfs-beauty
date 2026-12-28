// BFS Beauty — интерактив образца сайта
// ВНИМАНИЕ: это образец. Форма записи сейчас только показывает подтверждение
// на экране и никуда заявку не отправляет. Для настоящего клиента нужно
// подключить отправку заявки салону (например, на e-mail через Formspree /
// Web3Forms или на свой сервер) и только потом публиковать сайт.

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- Липкая шапка с blur при прокрутке ---------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Анимации появления при прокрутке ---------- */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- Вкладки категорий услуг ---------- */
  var tabs = document.querySelectorAll(".tab");
  var panels = document.querySelectorAll(".price-list");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      panels.forEach(function (panel) {
        var isTarget = panel.getAttribute("data-panel") === tab.getAttribute("data-tab");
        panel.hidden = !isTarget;
        panel.classList.toggle("is-active", isTarget);
      });
    });
  });

  /* ---------- Кнопки SPA-карточек подставляют услугу в форму ---------- */
  var serviceSelect = document.getElementById("field-service");
  document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      var wanted = link.getAttribute("data-service");
      for (var i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].text === wanted) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    });
  });

  /* ---------- Форма записи ---------- */
  var form = document.getElementById("booking-form");
  var nameInput = document.getElementById("field-name");
  var phoneInput = document.getElementById("field-phone");
  var dateInput = document.getElementById("field-date");
  var errorBox = document.getElementById("form-error");
  var successBox = document.getElementById("form-success");

  // Нельзя выбрать прошедшую дату
  var today = new Date();
  var iso = today.toISOString().split("T")[0];
  dateInput.min = iso;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    errorBox.hidden = true;
    successBox.hidden = true;

    var name = nameInput.value.trim();
    var phone = phoneInput.value.trim();
    var service = serviceSelect.value;
    var date = dateInput.value;

    if (!name || !phone || !service || !date) {
      errorBox.textContent = "Lūdzu, aizpildiet visus laukus: vārdu, tālruni, pakalpojumu un datumu.";
      errorBox.hidden = false;
      return;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      errorBox.textContent = "Lūdzu, norādiet pareizu tālruņa numuru.";
      errorBox.hidden = false;
      phoneInput.focus();
      return;
    }
    if (date < iso) {
      errorBox.textContent = "Lūdzu, izvēlieties datumu nākotnē.";
      errorBox.hidden = false;
      dateInput.focus();
      return;
    }

    // TODO для настоящего клиента: здесь отправить заявку салону
    // (fetch на Formspree/Web3Forms или свой backend), а не только
    // показывать подтверждение.
    var niceDate = new Date(date + "T00:00:00").toLocaleDateString("lv-LV", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    successBox.textContent =
      "Paldies, " + name + "! Jūsu pieteikums ir saņemts: " +
      service + ", " + niceDate +
      ". Mēs sazināsimies ar jums pa tālruni " + phone + ", lai apstiprinātu laiku.";
    successBox.hidden = false;
    form.reset();
  });
});
