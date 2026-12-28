const galerie = document.getElementById("galerie");
const dialog = document.getElementById("dialogbox");
const dialogImg = document.getElementById("dialog-img");
const prevBtn = document.getElementById("btn-prev");
const nextBtn = document.getElementById("btn-next");
const closeBtn = document.getElementById("btn-close");
const count = document.getElementById("counter");
const dialogCaption = document.getElementById("descript");

let currentIndex = 0;
let htmlOutput = "";

for (let i = 0; i < images.length; i++) {
  const imgDes = imgDescript[i] || "";
  htmlOutput += `<img src="${files}${images[i]}.jpg" data-index="${i}" alt="${imgDes}" tabindex="0" role="button">`;
}

galerie.innerHTML = htmlOutput;

const galerieImg = galerie.getElementsByTagName("img");

function showImg(index) {
  currentIndex = (index + galerieImg.length) % galerieImg.length;
  const currentImg = galerieImg[currentIndex];
  const imgText = currentImg.getAttribute("alt") || "";

  dialogImg.src = currentImg.src;
  dialogImg.alt = imgText;
  dialogCaption.textContent = imgText;
  count.textContent = `${currentIndex + 1} / ${galerieImg.length}`;
}

function openDialog(imgElement) {
  showImg(Number(imgElement.dataset.index));
  dialog.showModal();
}

galerie.addEventListener("click", function (event) {
  if (event.target.tagName === "IMG") {
    openDialog(event.target);
  }
});

galerie.addEventListener("keydown", function (event) {
  if (
    event.target.tagName === "IMG" &&
    (event.key === "Enter" || event.key === " ")
  ) {
    event.preventDefault();
    openDialog(event.target);
  }
});

prevBtn.addEventListener("click", function () {
  showImg(currentIndex - 1);
});

nextBtn.addEventListener("click", function () {
  showImg(currentIndex + 1);
});

dialog.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") {
    showImg(currentIndex - 1);
  } else if (event.key === "ArrowRight") {
    showImg(currentIndex + 1);
  }
});

closeBtn.addEventListener("click", function () {
  dialog.close();
});

dialog.addEventListener("click", function (event) {
  if (event.target === dialog) {
    dialog.close();
  }
});

dialog.addEventListener("close", function () {
    dialogImg.src = "";
    dialogImg.alt = "";
    dialogCaption.textContent = "";
    count.textContent = "";
});

