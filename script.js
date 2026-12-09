
// =================================
//     JAVASCRIPT: ANIMACIÓN
//================================= -->

// =================================
//     JAVASCRIPT: ANIMACIÓN
// =================================

function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function abrirSobre() {

    const sobre = document.getElementById("sobre");
    const tarjeta = document.querySelector(".tarjeta");
    const invitacion = document.getElementById("invitacion");
    const boton = document.getElementById("boton");

    if (sobre.classList.contains("abierto")) return;

    // Evitar doble ejecución
    sobre.classList.add("abierto");
    boton.style.display = "none";

    // Detectar si estamos en celular
    const esCelular = window.matchMedia("(max-width: 600px)").matches;

    // Distancia de salida según pantalla
    const desplazamiento = esCelular ? -155 : -190;

    // 1. Esperar a que termine de abrirse la solapa
    // 1. Abrir y esperar a que termine realmente la solapa
    await new Promise(resolve => {

        const finalizar = (evento) => {

            if (evento.propertyName !== "transform") return;

            sobre.querySelector(".solapa").removeEventListener(
                "transitionend",
                finalizar
            );

            resolve();
        };

        sobre.querySelector(".solapa").addEventListener(
            "transitionend",
            finalizar
        );

    });
    await esperar(1000);
    // 2. Sacar la tarjeta
    tarjeta.classList.add("salir");

    // 3. Esperar a que termine de salir la tarjeta
    await esperar(1200);

    // 4. Calcular el zoom necesario
    const anchoPantalla = window.innerWidth;
    const altoPantalla = window.innerHeight;

    const anchoTarjeta = tarjeta.offsetWidth;
    const altoTarjeta = tarjeta.offsetHeight;

    const zoom = Math.max(
        anchoPantalla / anchoTarjeta,
        altoPantalla / altoTarjeta
    ) * 1.5;

    // 5. Preparar animación del zoom
    tarjeta.style.transition =
        "transform 2s ease-in, opacity 2s ease-in";

    tarjeta.style.zIndex = "30";

    // Forzar actualización antes de iniciar el zoom
    void tarjeta.offsetWidth;

    // 6. Aplicar zoom manteniendo la posición de salida
    tarjeta.style.transform =
        `translateY(${desplazamiento}px) scale(${zoom})`;

    tarjeta.style.opacity = "1";

    // 7. Esperar a que termine el zoom
    await esperar(2000);

    // 8. Desaparecer el sobre y mostrar la invitación
    sobre.classList.add("desaparecer");
    invitacion.classList.add("visible");
}


// =================================
//       CUENTA REGRESIVA
// =================================

// Fecha y hora de la celebración
const fechaFiesta = new Date(
    "2026-12-19T18:00:00-05:00"
).getTime();

function actualizarContador() {

    const ahora = new Date().getTime();
    const diferencia = fechaFiesta - ahora;

    if (diferencia <= 0) {

        document.querySelector(".cuenta-regresiva").innerHTML =
            "¡Hoy es el gran día!";

        clearInterval(intervaloContador);
        return;
    }

    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
    );

    const minutos = Math.floor(
        (diferencia / (1000 * 60)) % 60
    );

    const segundos = Math.floor(
        (diferencia / 1000) % 60
    );

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;
}
let intervaloContador;

actualizarContador();

intervaloContador = setInterval(actualizarContador, 1000);
