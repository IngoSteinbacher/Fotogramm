    
        const dialogRef = document.getElementById("imgDi");
               
        function openDialog() {
            dialogRef.showModal();
        }
        function closeDialog() {
            dialogRef.close();
        }

        const ordner = "./assets/img/";
        const bilder = [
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

        bilder.forEach((datei) => {
        const img = document.createElement("img");
        img.src = ordner + datei;
        img.alt = datei;
        img.loading = "lazy";
        galerie.appendChild(img);
        });
