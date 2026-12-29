const galerie = document.getElementById("galerie");
const dialog = document.getElementById("dialogbox");
const dialogImg = document.getElementById("dialog-img");
const prevBtn = document.getElementById("btn-prev");
const nextBtn = document.getElementById("btn-next");
const closeBtn = document.getElementById("btn-close");
const count = document.getElementById("counter");
const dialogCaption = document.getElementById("descript");
const galerieImg = galerie.getElementsByTagName("img");
const narrowDialog = document.getElementById('dialog-smal');
const mediaQuery = window.matchMedia('(max-width: 330px)');

let currentIndex = 0;
let htmlOutput = "";

function closeDialog() {
  dialog.close();
}

function erstelleGalerie() {
    for (let i = 0; i < images.length; i++) {
    document.getElementById("galerie").innerHTML += `
        <img src="${files}${images[i]}" alt="${imgDescript[i]}" class="galery-item" tabindex="0">`;
  }
}

function showImg(index) {
    currentIndex = (index + images.length) % images.length;
    document.getElementById("dialog-img").src = files + images[currentIndex];
    document.getElementById("dialog-img").alt = imgDescript[currentIndex];
    document.getElementById("descript").textContent = imgDescript[currentIndex];
    count.textContent = `${currentIndex + 1} / ${galerieImg.length}`;
}

function aktivDialog() {
    let list = document.getElementsByClassName("galery-item");

    for (let i = 0; i < list.length; i++) {
        list[i].onclick = function () {
            showImg(i);
            document.getElementById("dialogbox").showModal();
        };
    

        list[i].onkeydown = function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                showImg(i);
                document.getElementById("dialogbox").showModal();
            }
        };

    }
}  
  

erstelleGalerie();

aktivDialog()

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

function syncNarrowDialog(e) {
  if (e.matches) {
    if (!narrowDialog.open) narrowDialog.showModal();
  }
  else if (narrowDialog.open) {
    narrowDialog.close();
  }
}

syncNarrowDialog(mediaQuery);
mediaQuery.addEventListener('change', syncNarrowDialog);