// Mobil Menü Kontrolü
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Butona tıklayınca aç / kapat
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Linklere tıklayınca menüyü otomatik kapat
const tumLinkler = navLinks.querySelectorAll("a");
tumLinkler.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Yetenek çubuklarını kaydırma sırasında canlandır
const skillCards = document.querySelectorAll(".skill-fill");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const value = bar.getAttribute("data-value");
        bar.style.width = value + "%";
        observer.unobserve(bar);
      }
    });
  },
  { threshold: 0.4 },
);

skillCards.forEach((bar) => {
  observer.observe(bar);
});

// Navbar kaydırma efekti
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)";
  } else {
    nav.style.boxShadow = "none";
  }
});

// 📩 İLETİŞİM FORMU ÇALIŞMASI
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const ad = document.getElementById("ad").value.trim();
  const email = document.getElementById("email").value.trim();
  const konu =
    document.getElementById("konu").value.trim() || "Web Sitesi Mesajı";
  const mesaj = document.getElementById("mesaj").value.trim();

  if (!ad || !email || !mesaj) {
    formMessage.className = "form-message error";
    formMessage.textContent = "❌ Lütfen zorunlu alanları (*) doldurun.";
    return;
  }

  // E-posta formatı kontrolü
  const emailKontrol = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailKontrol.test(email)) {
    formMessage.className = "form-message error";
    formMessage.textContent = "❌ Geçerli bir e-posta adresi girin.";
    return;
  }

  // ✅ Mailto bağlantısı oluştur (doğrudan e-posta istemcisi açılır)
  const mailtoLink = `mailto:ornek@email.com?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent("Gönderen: " + ad + "\nE-posta: " + email + "\n\nMesaj:\n" + mesaj)}`;

  window.location.href = mailtoLink;

  // Başarılı mesaj
  formMessage.className = "form-message success";
  formMessage.textContent = "✅ Başarılı! E-posta istemciniz açılıyor...";

  // Formu sıfırla
  contactForm.reset();
});

// 📥 CV İNDİRME Butonu Bildirimi
const cvDownloadBtn = document.getElementById("cvDownloadBtn");
cvDownloadBtn.addEventListener("click", function () {
  // Kullanıcıya dosya yerleştirmeyi hatırlat
  setTimeout(() => {
    alert(
      '📌 Lütfen kendi CV dosyanızı proje klasörünüze "cv.pdf" adıyla yerleştirmeyi unutmayın!',
    );
  }, 500);
});
