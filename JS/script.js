    

        const dialogDef = document.getElementById("lightbox");

        function openDialog() {
            dialogDef.showModal();
        }
        function closeDialog() {
            dialogDef.close();
        }

        // Alle Bilder der Galerie als Array einsammeln
        const bilder = Array.from(document.querySelectorAll('#galerie img'));
        const dialog = document.getElementById('lightbox');
        const dialogImg = document.getElementById('dialog-img');
        const zaehler = document.getElementById('bild-zaehler');

        let aktuellerIndex = 0;

        // Funktion zum Aktualisieren des Bildes im Dialog
        function zeigeBild(index) {
            // Endlos-Schleife: Nach Bild 12 kommt wieder Bild 1 (und umgekehrt)
            aktuellerIndex = (index + bilder.length) % bilder.length;

            const ausgewaehltesBild = bilder[aktuellerIndex];
            dialogImg.src = ausgewaehltesBild.src;
            dialogImg.alt = ausgewaehltesBild.alt;
            zaehler.textContent = `${aktuellerIndex + 1} / ${bilder.length}`;
        }

        // Klick-Event auf jedes der 12 Galerie-Bilder legen
        bilder.forEach((img, index) => {
            img.addEventListener('click', () => {
                zeigeBild(index);
                dialog.showModal(); // Öffnet den Dialog zentriert über allem
            });
        });

        // Buttons zum Durchschalten und Schließen
        document.getElementById('btn-prev').addEventListener('click', () => zeigeBild(aktuellerIndex - 1));
        document.getElementById('btn-next').addEventListener('click', () => zeigeBild(aktuellerIndex + 1));
        document.getElementById('btn-close').addEventListener('click', () => dialog.close());

        // Schließen beim Klick auf den dunklen Hintergrund (Backdrop)
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) {
                dialog.close();
            }
        });

        // Tastatursteuerung (Pfeil links/rechts) bei geöffnetem Dialog
        document.addEventListener('keydown', (event) => {
            if (!dialog.open) return;
            if (event.key === 'ArrowLeft') zeigeBild(aktuellerIndex - 1);
            if (event.key === 'ArrowRight') zeigeBild(aktuellerIndex + 1);
        });