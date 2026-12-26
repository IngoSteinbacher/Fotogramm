
const galerie = document.getElementById("galerie");
const dialog = document.getElementById("dialogbox");
const dialogImg = document.getElementById("dialog-img");
const prevBtn = document.getElementById("btn-prev");
const nextBtn = document.getElementById("btn-next");
const schliessenBtn = document.getElementById("btn-close");
const count = document.getElementById("counter");
const dialogCaption = document.getElementById("descript");


function erstelleGalerie(images, imgFiles, description, ending = ".jpg") {

    let currentIndex = 0;

    function openImg(index) {
      currentIndex = (index + imgFiles.length) % imgFiles.length;
      const name = imgFiles[currentIndex];
      const descript = description[currentIndex] ?? "";

      dialogImg.src = `${images}${name}${ending}`;
      dialogImg.alt = descript;
      dialogCaption.textContent = descript;
      count.textContent = `${currentIndex + 1}/${imgFiles.length}`;
    }

    function openDialog(index) {
      openImg(index);
      dialog.showModal();
    }

    for (let i = 0; i < imgFiles.length; i++) {
      const name = imgFiles[i];
      const descript = description[i] ?? "";
      const fullPath = `${images}${name}${ending}`;
      const html = `<img src="${fullPath}" alt="${descript}" data-index="${i}" tabindex="0" role="button" style=" cursor: pointer">`;

      galerie.insertAdjacentHTML("beforeend", html);
    }
   
    galerie.onclick = function (event) {
      const bild = event.target;
        if (bild.tagName === "IMG") {
        bild.focus();
        openDialog(Number(bild.dataset.index));
      }
    };

    galerie.onkeydown = function (event) {
      const bild = event.target;
      if (bild.tagName === "IMG" && event.key === "Enter") {
        event.preventDefault();
        openDialog(Number(bild.dataset.index));
      }
    };


    prevBtn.onclick = function () {
      openImg(currentIndex - 1);
    };

    nextBtn.onclick = function () {
        openImg(currentIndex + 1);
    };

    schliessenBtn.onclick = function () {
        dialog.close();
    };

    dialog.onclick = (event) => {
      if (event.target === dialog) {
          dialog.close();
      }
    };
}

erstelleGalerie(files, images, imgDescript, ".jpg");

