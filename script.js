const files = "./assets/img/";

const images = [
  "alaska-810433_1280",
  "anime-8788959_1280",
  "atmosphere-8752835_1280",
  "blue-tit-8521052_1280",
  "hurricane-92968_1280",
  "lake-2896379_1280",
  "moorente-8783210_1280",
  "sea-2563389_1280",
  "snow-bunting-6781122_1280",
  "snow-leopard-cubs-8039138_1280",
  "travel-8785493_1280",
  "winter-1675197_1280",
];

const imgDescript = [
  "See in Alaska",
  "Stadt im Animestyle",
  "Wolkenatmosphere",
  "Blaumeise",
  "Auge eines Hurrican",
  "Seelandschaft",
  "Moorente",
  "Person auf einem See",
  "Schneeammer",
  "Schneeleopard",
  "Reiselandschaft",
  "Winterlandschaft",
];
 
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
        // const html = `<img src="${kompletterPfad}" alt="${beschreibung}" data-index="${i}" >`;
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

    
}

erstelleGalerie(files, images, imgDescript, ".jpg");

