document.addEventListener("DOMContentLoaded", () => {

    const inicio = document.getElementById("inicio");
    const experiencia = document.getElementById("experiencia");

    const btnAbrir = document.getElementById("btnAbrir");
    const btnSorpresa = document.getElementById("btnSorpresa");
    const btnVolver = document.getElementById("btnVolver");

    const mensajeSorpresa = document.getElementById("mensajeSorpresa");

    const musica = document.getElementById("musica");
    const controlMusica = document.getElementById("controlMusica");

    musica.volume = 0.65;

    function actualizarControl() {
        if (musica.paused) {
            controlMusica.textContent = "♫";
            controlMusica.title = "Activar música";
            controlMusica.setAttribute("aria-label", "Activar música");
        } else {
            controlMusica.textContent = "♫";
            controlMusica.title = "Pausar música";
            controlMusica.setAttribute("aria-label", "Pausar música");
        }
    }

    async function reproducirMusica() {
        try {
            await musica.play();
            actualizarControl();
            return true;
        } catch (error) {
            actualizarControl();
            return false;
        }
    }

    reproducirMusica();

    function activarConPrimerToque() {
        if (musica.paused) {
            reproducirMusica();
        }

        if (!musica.paused) {
            document.removeEventListener("pointerdown", activarConPrimerToque);
            document.removeEventListener("keydown", activarConPrimerToque);
        }
    }

    document.addEventListener("pointerdown", activarConPrimerToque);
    document.addEventListener("keydown", activarConPrimerToque);

    // Abrir experiencia
    btnAbrir.addEventListener("click", () => {

        inicio.classList.add("oculto");
        experiencia.classList.remove("oculto");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        reproducirMusica();

    });

    // Control musical
    controlMusica.addEventListener("click", async () => {

        if (musica.paused) {
            await reproducirMusica();
        } else {
            musica.pause();
        }

        actualizarControl();

    });

    musica.addEventListener("play", actualizarControl);
    musica.addEventListener("pause", actualizarControl);

    // Mensaje sorpresa
    btnSorpresa.addEventListener("click", () => {

        mensajeSorpresa.classList.toggle("oculto");

        if (mensajeSorpresa.classList.contains("oculto")) {

            btnSorpresa.textContent =
                "Descubrir mensaje especial ✨";

        } else {

            btnSorpresa.textContent =
                "Cerrar mensaje ♡";

            mensajeSorpresa.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    });

    // Volver a portada
    btnVolver.addEventListener("click", () => {

        experiencia.classList.add("oculto");
        inicio.classList.remove("oculto");

        mensajeSorpresa.classList.add("oculto");

        btnSorpresa.textContent =
            "Descubrir mensaje especial ✨";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
