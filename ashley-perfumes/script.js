const dialog = document.getElementById("quick-modal");
const modalContent = document.getElementById("modal-content");

function openImageViewer(src, name) {
  const view = document.createElement("div");
  view.className = "lightbox-product";
  const image = document.createElement("img");
  image.src = src;
  image.alt = name;
  const caption = document.createElement("p");
  caption.textContent = name;
  view.append(image, caption);
  modalContent.replaceChildren(view);
  dialog.showModal();
}

document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    openImageViewer(
      button.dataset.lightbox,
      button.dataset.lightboxName || button.querySelector("img")?.alt || "Ashley Perfumes"
    );
  });
});

document.getElementById("modal-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
