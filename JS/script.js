        const ordner = "./assets/img/";
        const dateien = [
            "alaska-810433_1280.jpg",
            "anime-8788959_1280.jpg",
            "atmosphere-8752835_1280.png",
            "blue-tit-8521052_1280.jpg",
            "hurricane-92968_1280.jpg",
            "lake-2896379_1280.jpg",
            "moorente-8783210_1280.jpg",
            "sea-2563389_1280.jpg",
            "snow-bunting-6781122_1280.jpg",
            "snow-leopard-cubs-8039138_1280.jpg",
            "travel-8785493_1280.jpg",
            "winter-1675197_1280.jpg"
        ];

        const galerie = document.getElementById("galerie");

        dateien.forEach((datei) => {
            const img = document.createElement("img");
            img.src = `${ordner}${datei}`;
            img.alt = datei;
            img.loading = "lazy";
            galerie.appendChild(img);
        });

        const bilder = Array.from(document.querySelectorAll('#galerie img'));
        const dialog = document.getElementById('lightbox');
        const dialogImg = document.getElementById('dialog-img');
        const zaehler = document.getElementById('bild-zaehler');

        let aktuellerIndex = 0;

        
        function zeigeBild(index) {

            aktuellerIndex = (index + bilder.length) % bilder.length;

            const ausgewaehltesBild = bilder[aktuellerIndex];
            dialogImg.src = ausgewaehltesBild.src;
            dialogImg.alt = ausgewaehltesBild.alt;
            zaehler.textContent = `${aktuellerIndex + 1} / ${bilder.length}`;
        }

        
        bilder.forEach((img, index) => {
            img.addEventListener('click', () => {
                zeigeBild(index);
                dialog.showModal(); 
            });
        });

        
        document.getElementById('btn-prev').addEventListener('click', () => zeigeBild(aktuellerIndex - 1));
        document.getElementById('btn-next').addEventListener('click', () => zeigeBild(aktuellerIndex + 1));
        document.getElementById('btn-close').addEventListener('click', () => dialog.close());

        
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) {
                dialog.close();
            }
        });

        
        document.addEventListener('keydown', (event) => {
            if (!dialog.open) return;
            if (event.key === 'ArrowLeft') zeigeBild(aktuellerIndex - 1);
            if (event.key === 'ArrowRight') zeigeBild(aktuellerIndex + 1);
        });

