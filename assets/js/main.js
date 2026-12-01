/*!
 * Copyright (c) 2026 Volkan Pekduru. Tüm hakları saklıdır (All Rights Reserved).
 * Bu yazılım ve kaynak kodlarının izinsiz kopyalanması, değiştirilmesi veya dağıtılması yasaktır.
 */
document.addEventListener("DOMContentLoaded", () => {
  // 1. SSS Akordeon: Bir soru açıldığında diğerini otomatik kapatır
  const faqItems = document.querySelectorAll("details");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqItems.forEach((otherItem) => {
          if (otherItem !== item && otherItem.open) {
            otherItem.removeAttribute("open");
          }
        });
      }
    });
  });

  // 2. Masaüstü ve mobil kullanıcılar için tek tıkla numara kopyalama
  const copyBtn = document.getElementById("copyPhoneBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const phoneNumber = "0554 122 38 38";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(phoneNumber).then(() => {
          const originalText = copyBtn.textContent;
          copyBtn.textContent = "Kopyalandı ✓";
          copyBtn.classList.add("copied");
          setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.classList.remove("copied");
          }, 2000);
        }).catch(() => {});
      }
    });
  }

  // 3. Footer yıl bilgisini otomatik güncel tutma
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 4. Mobil Hamburger Menü ve Hizmetler Açılır Menü (Dropdown) Kontrolü
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const dropdown = document.querySelector(".nav-dropdown");
  const dropdownBtn = document.querySelector(".dropdown-toggle");

  const closeMenus = () => {
    if (navLinks && navLinks.classList.contains("active")) {
      navLinks.classList.remove("active");
      if (mobileBtn) {
        mobileBtn.setAttribute("aria-expanded", "false");
        mobileBtn.textContent = "☰";
      }
    }
    if (dropdown && dropdown.classList.contains("open")) {
      dropdown.classList.remove("open");
      if (dropdownBtn) {
        dropdownBtn.setAttribute("aria-expanded", "false");
      }
    }
  };

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle("active");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
      mobileBtn.textContent = isOpen ? "✕" : "☰";
    });
  }

  if (dropdown && dropdownBtn) {
    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.toggle("open");
      dropdownBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 5. Menü içindeki bir linke tıklanınca mobil menüyü otomatik kapat
  if (navLinks) {
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenus);
    });
  }

  // 6. Sayfada menü dışında boş bir yere tıklanınca açık menüleri kapat
  document.addEventListener("click", (e) => {
    if (navLinks && navLinks.classList.contains("active")) {
      if (!navLinks.contains(e.target) && e.target !== mobileBtn) {
        navLinks.classList.remove("active");
        if (mobileBtn) {
          mobileBtn.setAttribute("aria-expanded", "false");
          mobileBtn.textContent = "☰";
        }
      }
    }
    if (dropdown && dropdown.classList.contains("open")) {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("open");
        if (dropdownBtn) {
          dropdownBtn.setAttribute("aria-expanded", "false");
        }
      }
    }
  });

  // 7. Escape tuşu ve masaüstü genişliğine geçişte açık menüleri temizle
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1080) {
      closeMenus();
    }
  });

  // 8. KVKK Çerez Onay Kutusu, Tercih Yönetimi ve İzin Geri Alma
  const showCookieBanner = () => {
    const existing = document.querySelector(".cookie-banner");
    if (existing) existing.remove();

    const banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Çerez Tercihleri");
    banner.innerHTML = `
      <div class="cookie-text">
        <strong>Çerez Kullanımı:</strong> Sitemizde ziyaretçi trafiğini analiz etmek ve hizmet kalitemizi artırmak amacıyla analitik çerezler kullanılmaktadır.
      </div>
      <div class="cookie-actions">
        <button type="button" class="cookie-btn cookie-btn-reject" id="cookieReject">Reddet</button>
        <button type="button" class="cookie-btn cookie-btn-accept" id="cookieAccept">Kabul Et</button>
      </div>
    `;
    document.body.appendChild(banner);

    const handleChoice = (status) => {
      try {
        localStorage.setItem("pulsar_cookie_consent", status);
      } catch (e) {}
      if (typeof gtag === "function") {
        gtag("consent", "update", { analytics_storage: status });
      }
      banner.remove();
    };

    document.getElementById("cookieAccept").addEventListener("click", () => handleChoice("granted"));
    document.getElementById("cookieReject").addEventListener("click", () => handleChoice("denied"));
  };

  let savedConsent = null;
  try {
    savedConsent = localStorage.getItem("pulsar_cookie_consent");
  } catch (e) {}

  if (!savedConsent) {
    showCookieBanner();
  }

  document.querySelectorAll("[data-open-cookie-settings]").forEach((btn) => {
    btn.addEventListener("click", () => {
      showCookieBanner();
    });
  });
});
