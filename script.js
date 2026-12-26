
const galerie = document.getElementById("galerie");
const dialog = document.getElementById("dialogbox");
const dialogImg = document.getElementById("dialog-img");
const prevBtn = document.getElementById("btn-prev");
const nextBtn = document.getElementById("btn-next");
const schliessenBtn = document.getElementById("btn-close");
const count = document.getElementById("counter");
const dialogCaption = document.getElementById("descript");


function erstelleGalerie(images, imgFiles, description, ending = ".jpg") {

    let aktuellerIndex = 0;

    function zeigeBild(index) {
      aktuellerIndex = (index + imgFiles.length) % imgFiles.length;
      const name = imgFiles[aktuellerIndex];
      const beschreibung = description[aktuellerIndex] ?? "";

      dialogImg.src = `${images}${name}${ending}`;
      dialogImg.alt = beschreibung;
      dialogCaption.textContent = beschreibung;
      count.textContent = `${aktuellerIndex + 1}/${imgFiles.length}`;
    }

    function oeffneDialog(index) {
      zeigeBild(index);
      dialog.showModal();
    }

    for (let i = 0; i < imgFiles.length; i++) {
      const name = imgFiles[i];
      const beschreibung = description[i] ?? "";
      const kompletterPfad = `${images}${name}${ending}`;
      const html = `<img src="${kompletterPfad}" alt="${beschreibung}" data-index="${i}" tabindex="0" role="button" style=" cursor: pointer">`;

      galerie.insertAdjacentHTML("beforeend", html);
    }
   
    galerie.onclick = function (event) {
      const bild = event.target;
        if (bild.tagName === "IMG") {
        bild.focus();
        oeffneDialog(Number(bild.dataset.index));
      }
    };

    galerie.onkeydown = function (event) {
      const bild = event.target;
      if (bild.tagName === "IMG" && event.key === "Enter") {
        event.preventDefault();
        oeffneDialog(Number(bild.dataset.index));
      }
    };


    prevBtn.onclick = function () {
      zeigeBild(aktuellerIndex - 1);
    };

    nextBtn.onclick = function () {
        zeigeBild(aktuellerIndex + 1);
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

