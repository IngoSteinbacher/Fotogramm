// const dialogInit = document.querySelector('dialog');
const galery = document.getElementById("galery");
const dialog = document.getElementById("dialogbox");
const dialogImg = document.getElementById("dialog-img");
const prevBtn = document.getElementById("btn-prev");
const nextBtn = document.getElementById("btn-next");
const closeBtn = document.getElementById("btn-close");
const count = document.getElementById("counter");
const dialogCaption = document.getElementById("descript");
const galeryImg = galery.getElementsByTagName("img");
const narrowDialog = document.getElementById('dialog-smal');
const mediaQuery = window.matchMedia('(max-width: 330px)');

document.addEventListener("DOMContentLoaded", init);

let currentIndex = 0;
let htmlOutput = "";

function closeDialog() {
  dialog.close();
}

function dialogShow(index) {
  showImg(index);
  document.getElementById("dialogbox").showModal();
}

function showDialog(event, keylog) {
  if (event.key === "Enter") {
    event.preventDefault();
    showImg(keylog);
    document.getElementById("dialogbox").showModal();
  }
 };

function erstelleGalery() {
    for (let i = 0; i < images.length; i++) {
    document.getElementById("galery").innerHTML += `
        <img src="${files}${images[i]}" alt="${imgDescript[i]}" class="galery-item" tabindex="0">`;
  }
}

function showImg(index) {
    currentIndex = (index + images.length) % images.length;
    document.getElementById("dialog-img").src = files + images[currentIndex];
    document.getElementById("dialog-img").alt = imgDescript[currentIndex];
    document.getElementById("descript").textContent = imgDescript[currentIndex];
    count.textContent = `${currentIndex + 1} / ${galeryImg.length}`;
}

function activDialog() {
    let list = document.getElementsByClassName("galery-item");

    for (let i = 0; i < list.length; i++) {
        list[i].onclick = function () {
          dialogShow(i);
        };
    

      list[i].onkeydown = function (event) {
        showDialog(event, i);
      };
    }
}  

function previous() {
  showImg(currentIndex - 1);
};

function next() {
  showImg(currentIndex + 1);
};

function arrowDown(event) {
  if (event.key === "ArrowLeft") {
    showImg(currentIndex - 1);
  } else if (event.key === "ArrowRight") {
    showImg(currentIndex + 1);
  }
};

function closeBackdr(event) {
  if (event.target === dialog) {
    dialog.close();
  }
};

 function closeandclean() {
    dialogImg.src = "";
    dialogImg.alt = "";
    dialogCaption.textContent = "";
    count.textContent = "";
};

function syncNarrowDialog(e) {
  if (e.matches) {
    if (!narrowDialog.open) narrowDialog.showModal();
  }
  else if (narrowDialog.open) {
    narrowDialog.close();
  }
}
function init() {
  erstelleGalery();
  activDialog();
  syncNarrowDialog(mediaQuery);
  mediaQuery.addEventListener('change', syncNarrowDialog);
  dialog.addEventListener("keydown", arrowDown);
  dialog.addEventListener("click", closeBackdr);
  dialog.addEventListener("close", closeandclean);
}