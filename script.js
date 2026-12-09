
// =================================
//     JAVASCRIPT: ANIMACIÓN
//================================= -->
function abrirSobre() {

    const sobre = document.getElementById("sobre");
    const tarjeta = document.querySelector(".tarjeta");
    const invitacion = document.getElementById("invitacion");
    const boton = document.getElementById("boton");
    
    if (sobre.classList.contains("abierto")) return;
    
    // 1. Abrir el sobre
    sobre.classList.add("abierto");
    boton.style.display = "none";
    
    // 2. Esperar a que se abra la solapa
    setTimeout(() => {
    
    // 3. Sacar la tarjeta
    tarjeta.classList.add("salir");
    
        // 4. Esperar a que salga la tarjeta
        setTimeout(() => {
    
            // 3. Iniciar el zoom sin cambiar su posición
            tarjeta.style.transition = "transform 2s ease-in, opacity 1s ease-in";
                tarjeta.style.zIndex = "30";
                // Calcular el zoom necesario para cubrir la pantalla
                const anchoPantalla = window.innerWidth;
                const altoPantalla = window.innerHeight;
    
                const anchoTarjeta = tarjeta.offsetWidth;
                const altoTarjeta = tarjeta.offsetHeight;
    
                // Calcular cuánto debe crecer para cubrir toda la pantalla
                const zoom = Math.max(
                    anchoPantalla / anchoTarjeta,
                    altoPantalla / altoTarjeta
                ) * 1.5;
    
                // Aplicar el zoom
                tarjeta.style.transform = `translateY(-190px) scale(${zoom})`;
                tarjeta.style.opacity = "1";
    
            // 4. Mostrar la invitación
            setTimeout(() => {
                sobre.classList.add("desaparecer");
                invitacion.classList.add("visible");
            }, 2000);
    
        }, 3000);//tiempo que espera la targeta antes del zoom
    }, 700);
    }
    
    // Fecha y hora de la celebración
    const fechaFiesta = new Date("2026-12-19T18:00:00-05:00").getTime();
    
    function actualizarContador() {
    
        const ahora = new Date().getTime();
        const diferencia = fechaFiesta - ahora;
    
        if (diferencia <= 0) {
            document.querySelector(".cuenta-regresiva").innerHTML =
                "¡Hoy es el gran día!";
            return;
        }
    
        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
        const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
        const segundos = Math.floor((diferencia / 1000) % 60);
    
        document.getElementById("dias").textContent = dias;
        document.getElementById("horas").textContent = horas;
        document.getElementById("minutos").textContent = minutos;
        document.getElementById("segundos").textContent = segundos;
    }
    
    actualizarContador();
    setInterval(actualizarContador, 1000);