document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("show");
    });
  }

  // 2. Katalog Search & Filter (katalog.html)
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const bookCards = document.querySelectorAll(".book-card");

  function filterBooks() {
    const query = searchInput ? searchInput.value.toLowerCase() : "";
    const category = categoryFilter ? categoryFilter.value.toLowerCase() : "all";

    bookCards.forEach((card) => {
      const title = card.dataset.title.toLowerCase();
      const author = card.dataset.author.toLowerCase();
      const cat = card.dataset.category.toLowerCase();

      const matchesQuery = title.includes(query) || author.includes(query);
      const matchesCat = category === "all" || cat === category;

      card.style.display = matchesQuery && matchesCat ? "block" : "none";
    });
  }

  if (searchInput) searchInput.addEventListener("input", filterBooks);
  if (categoryFilter) categoryFilter.addEventListener("change", filterBooks);

  // 3. Gallery Lightbox (galeri.html)
  const galleryItems = document.querySelectorAll(".gallery-item img");
  const modal = document.getElementById("lightboxModal");
  const modalImg = document.getElementById("lightboxImg");
  const modalClose = document.getElementById("modalClose");

  if (modal && modalImg) {
    galleryItems.forEach((img) => {
      img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = img.src;
        modalImg.alt = img.alt;
      });
    });

    if (modalClose) {
      modalClose.addEventListener("click", () => {
        modal.style.display = "none";
      });
    }

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });
  }

  // 4. Contact Form Feedback (kontak.html)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = document.getElementById("nama").value.trim();
      const pesanStatus = document.getElementById("formStatus");
      if (pesanStatus) {
        pesanStatus.innerHTML = `<p style="color:#15803d; font-weight:600; margin-top:1rem;">Terima kasih, ${nama}! Pesan Anda telah berhasil dikirim ke tim Ananda Pustaka.</p>`;
      }
      contactForm.reset();
    });
  }
});
