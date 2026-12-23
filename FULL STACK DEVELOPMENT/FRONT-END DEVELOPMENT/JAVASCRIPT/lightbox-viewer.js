const galleryItems = document.querySelectorAll('.gallery-item');
const lightBox = document.querySelector('.lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const closeBtn = document.getElementById('close-btn');

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.src.replace("-thumbnail", "");
    lightBox.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  lightBox.style.display = "none";
});

lightBox.addEventListener("click", (event) => {
  if(event.target === lightBox){
    lightBox.style.display = "none";
  }
});
