document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle"),
    nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.textContent = open ? "×" : "☰";
    });
    nav
      .querySelectorAll("a")
      .forEach((link) =>
        link.addEventListener("click", () => nav.classList.remove("open")),
      );
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".site-nav a[href]").forEach((link) => {
    const linkPage = link.getAttribute("href");
    const isCurrentPage = linkPage === currentPage;

    link.classList.toggle("active", isCurrentPage);

    if (isCurrentPage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const modal = document.querySelector("#detail-modal");
  document.querySelectorAll(".detail-trigger").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelector("#modal-title").textContent = btn.dataset.title;
      document.querySelector("#modal-detail").textContent = btn.dataset.detail;
      modal?.classList.add("open");
      modal?.setAttribute("aria-hidden", "false");
    }),
  );
  document.querySelectorAll(".modal-close").forEach((btn) =>
    btn.addEventListener("click", () => {
      btn.closest(".modal")?.classList.remove("open");
      btn.closest(".modal")?.setAttribute("aria-hidden", "true");
    }),
  );
  document.querySelectorAll(".modal").forEach((item) =>
    item.addEventListener("click", (e) => {
      if (e.target === item) {
        item.classList.remove("open");
        item.setAttribute("aria-hidden", "true");
      }
    }),
  );
  document.querySelectorAll("[data-count]").forEach((counter) => {
    const target = Number(counter.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 35));
    const tick = () => {
      current = Math.min(target, current + step);
      counter.textContent = current + "+";
      if (current < target) requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          tick();
          observer.disconnect();
        }
      },
      {
        threshold: 0.5,
      },
    );
    observer.observe(counter);
  });
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const items = [...document.querySelectorAll(".filter-item")];
    group.querySelectorAll(".filter-button").forEach((button) =>
      button.addEventListener("click", () => {
        group.querySelector(".active")?.classList.remove("active");
        button.classList.add("active");
        const filter = button.dataset.filter;
        items.forEach((item) =>
          item.classList.toggle(
            "hidden",
            filter !== "all" && item.dataset.category !== filter,
          ),
        );
      }),
    );
  });
  document.querySelectorAll(".demo-form").forEach((form) =>
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const message = form.querySelector(".form-message");
      message.textContent = form.dataset.success;
      message.classList.add("show");
      form.reset();
    }),
  );
  const galleryItems = [...document.querySelectorAll(".gallery-item")],
    galleryModal = document.querySelector("#gallery-modal"),
    lightboxImage = document.querySelector("#lightbox-image");
  let galleryIndex = 0;
  const showGalleryImage = (index) => {
    galleryIndex = (index + galleryItems.length) % galleryItems.length;
    const image = galleryItems[galleryIndex]?.querySelector("img");
    if (image) {
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      galleryModal.classList.add("open");
      galleryModal.setAttribute("aria-hidden", "false");
    }
  };
  galleryItems.forEach((item) =>
    item.addEventListener("click", () =>
      showGalleryImage(Number(item.dataset.galleryIndex)),
    ),
  );
  document
    .querySelector("#gallery-prev")
    ?.addEventListener("click", () => showGalleryImage(galleryIndex - 1));
  document
    .querySelector("#gallery-next")
    ?.addEventListener("click", () => showGalleryImage(galleryIndex + 1));
});
