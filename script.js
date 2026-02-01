const sliderImages = document.querySelectorAll(".slide-in");
const options = {
  root: null,
  threshold: 0.5,
  rootMargin: "0px",
};
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entery) => {
    if (entery.isIntersecting) {
      entery.target.classList.add("active");
    } else {
      entery.target.classList.remove("active");
    }
  });
}, options);

sliderImages.forEach((image) => {
  observer.observe(image);
});
