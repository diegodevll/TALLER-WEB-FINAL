(function () {
    "use strict";

    const CLAVE_SESION = "riod_sesion";
    const CLAVE_BLOQUEO = "riod_bloqueo";
    const PAGINA_LOGIN = "login.html";
    const PAGINA_INICIO = "index.html";
    const PAGINAS = {
        "index.html": "Inicio",
        "listado.html": "Tienda",
        "detalle.html": "Ficha Técnica",
        "carrito.html": "Carrito",
        "nosotros.html": "Nosotros"
    };
    const HORAS_SESION = 8;
    const DIAS_RECORDAR = 7;
    const MAX_INTENTOS = 3;
    const SEGUNDOS_BLOQUEO = 30;

    // Solo cuentas de tipo Gamer (puedes editar o añadir más contraseñas/cuentas aquí)
    const usuarios = [
        {
            usuario: "gamer",
            correo: "gamer@riodgames.com",
            clave: "riod2026",
            nombre: "Gamer"
        },
        {
            usuario: "jugador",
            correo: "jugador@riodgames.com",
            clave: "games2026",
            nombre: "Jugador"
        }
    ];

    const buscarElemento = (selector) => document.querySelector(selector);

    /* ===== Sesión: guardar, leer y borrar ===== */
    function guardarSesion(persona, recordar) {
        const duracion = (recordar ? DIAS_RECORDAR * 24 : HORAS_SESION) * 60 * 60 * 1000;
        const datos = {
            usuario: persona.usuario,
            nombre: persona.nombre,
            expira: Date.now() + duracion
        };
        try {
            (recordar ? localStorage : sessionStorage).setItem(CLAVE_SESION, JSON.stringify(datos));
            return true;
        } catch (error) {
            return false;
        }
    }

    function leerSesion() {
        for (const almacen of [sessionStorage, localStorage]) {
            try {
                const guardada = almacen.getItem(CLAVE_SESION);
                if (guardada === null) {
                    continue;
                }
                const datos = JSON.parse(guardada);
                if (datos && typeof datos.expira === "number" && datos.expira > Date.now()) {
                    return datos;
                }
                almacen.removeItem(CLAVE_SESION);
            } catch (error) {
                try {
                    almacen.removeItem(CLAVE_SESION);
                } catch (otroError) {
                    // sin acceso al almacenamiento
                }
            }
        }
        return null;
    }

    function cerrarSesion() {
        try {
            sessionStorage.removeItem(CLAVE_SESION);
            localStorage.removeItem(CLAVE_SESION);
        } catch (error) {
            // nada que borrar
        }
    }

    /* ===== Páginas protegidas ===== */
    function nombreDePagina() {
        const partes = window.location.pathname.split("/");
        return partes[partes.length - 1] || PAGINA_INICIO;
    }

    function destinoActual() {
        return nombreDePagina() + window.location.search + window.location.hash;
    }

    function destinoSeguro(destino) {
        const coincidencia = /^([\w.-]+\.html)(?:[?#].*)?$/.exec(destino || "");
        return coincidencia && PAGINAS[coincidencia[1]] ? destino : PAGINA_INICIO;
    }

    function protegerPagina() {
        const sesion = leerSesion();
        if (sesion === null) {
            window.location.replace(`${PAGINA_LOGIN}?destino=${encodeURIComponent(destinoActual())}`);
            return;
        }
        const saludo = buscarElemento("#usuario-activo");
        if (saludo) {
            saludo.textContent = "Hola, " + sesion.nombre;
        }
        if (document.body) {
            document.body.hidden = false;
        }
    }

    function revisarAlVolver(evento) {
        if (evento.persisted) {
            protegerPagina();
        }
    }

    /* ===== login.html ===== */
    function buscarUsuario(identificador, clave) {
        const limpio = String(identificador || "").trim().toLowerCase();
        for (const candidato of usuarios) {
            const coincideNombre =
                candidato.usuario.toLowerCase() === limpio ||
                candidato.correo.toLowerCase() === limpio;
            if (coincideNombre && candidato.clave === clave) {
                return candidato;
            }
        }
        return null;
    }

    function mostrarError(campo, idError, mensaje) {
        if (!campo) {
            return mensaje === "";
        }
        campo.classList.toggle("error", mensaje !== "");
        const elError = buscarElemento("#" + idError);
        if (elError) {
            elError.textContent = mensaje;
        }
        return mensaje === "";
    }

    function validarCampos(campoUsuario, campoClave) {
        const usuario = campoUsuario ? campoUsuario.value.trim() : "";
        const clave = campoClave ? campoClave.value : "";
        let errorUsuario = "";
        let errorClave = "";

        if (usuario === "") {
            errorUsuario = "Escribe tu usuario o correo.";
        } else if (usuario.length < 3) {
            errorUsuario = "El usuario debe tener al menos 3 caracteres.";
        }

        if (clave === "") {
            errorClave = "Escribe tu contraseña.";
        } else if (clave.length < 6) {
            errorClave = "La contraseña debe tener al menos 6 caracteres.";
        }

        const resultados = [
            mostrarError(campoUsuario, "error-usuario", errorUsuario),
            mostrarError(campoClave, "error-clave", errorClave)
        ];
        return !resultados.includes(false);
    }

    function mostrarAvisoInicial(aviso) {
        if (!aviso) {
            return;
        }
        const parametros = new URLSearchParams(window.location.search);
        const destino = destinoSeguro(parametros.get("destino"));
        let texto = "";

        if (parametros.get("salio") === "1") {
            texto = "Cerraste sesión correctamente. ¡Vuelve pronto!";
            aviso.classList.add("mensaje-ok");
        } else if (parametros.get("destino") !== null && destino !== PAGINA_INICIO) {
            const paginaBase = destino.split(/[?#]/)[0];
            if (PAGINAS[paginaBase]) {
                texto = `Inicia sesión para continuar a «${PAGINAS[paginaBase]}».`;
            }
        }

        if (texto !== "") {
            aviso.textContent = texto;
            aviso.classList.remove("oculto");
        }
    }

    function prepararLogin(formulario) {
        const campoUsuario = buscarElemento("#usuario");
        const campoClave = buscarElemento("#clave");
        const casillaMostrar = buscarElemento("#mostrar-clave");
        const casillaRecordar = buscarElemento("#recordarme");
        const botonIngresar = buscarElemento("#btnIngresar");
        const mensaje = buscarElemento("#msg-login");
        const aviso = buscarElemento("#aviso-login");
        let intentosFallidos = 0;
        let temporizador = null;

        if (leerSesion() !== null) {
            window.location.replace(PAGINA_INICIO);
            return;
        }

        mostrarAvisoInicial(aviso);

        function segundosDeBloqueo() {
            let hasta = 0;
            try {
                hasta = Number(sessionStorage.getItem(CLAVE_BLOQUEO)) || 0;
            } catch (error) {
                hasta = 0;
            }
            return Math.max(0, Math.ceil((hasta - Date.now()) / 1000));
        }

        function actualizarBloqueo() {
            const faltan = segundosDeBloqueo();
            if (faltan > 0) {
                if (botonIngresar) botonIngresar.disabled = true;
                if (mensaje) mensaje.textContent = `Demasiados intentos. Espera ${faltan} s para volver a intentar.`;
                return;
            }
            clearInterval(temporizador);
            temporizador = null;
            if (botonIngresar) botonIngresar.disabled = false;
            intentosFallidos = 0;
            if (mensaje) mensaje.textContent = "";
        }

        function iniciarBloqueo() {
            try {
                sessionStorage.setItem(CLAVE_BLOQUEO, String(Date.now() + SEGUNDOS_BLOQUEO * 1000));
            } catch (error) {
                // sin almacenamiento
            }
            actualizarBloqueo();
            temporizador = setInterval(actualizarBloqueo, 1000);
        }

        function iniciarSesion(evento) {
            evento.preventDefault();
            if (segundosDeBloqueo() > 0) {
                return;
            }
            if (mensaje) mensaje.textContent = "";
            if (!validarCampos(campoUsuario, campoClave)) {
                return;
            }

            const persona = buscarUsuario(campoUsuario.value, campoClave.value);
            if (persona === null) {
                intentosFallidos++;
                if (intentosFallidos >= MAX_INTENTOS) {
                    campoClave.value = "";
                    iniciarBloqueo();
                    return;
                }
                const quedan = MAX_INTENTOS - intentosFallidos;
                if (mensaje) {
                    mensaje.textContent = `Usuario o contraseña incorrectos. Te ${quedan === 1 ? "queda 1 intento" : "quedan " + quedan + " intentos"}.`;
                }
                campoClave.value = "";
                campoClave.focus();
                return;
            }

            const recordar = casillaRecordar ? Boolean(casillaRecordar.checked) : false;
            if (!guardarSesion(persona, recordar)) {
                if (mensaje) {
                    mensaje.textContent = "Tu navegador bloquea el almacenamiento: activa las cookies y vuelve a intentar.";
                }
                return;
            }

            try {
                sessionStorage.removeItem(CLAVE_BLOQUEO);
            } catch (error) {
                // nada que limpiar
            }

            const destino = destinoSeguro(new URLSearchParams(window.location.search).get("destino"));
            window.location.assign(destino);
        }

        function alternarClave() {
            if (campoClave && casillaMostrar) {
                campoClave.type = casillaMostrar.checked ? "text" : "password";
            }
        }

        function limpiarErrores() {
            if (segundosDeBloqueo() === 0 && mensaje) {
                mensaje.textContent = "";
            }
            mostrarError(campoUsuario, "error-usuario", "");
            mostrarError(campoClave, "error-clave", "");
        }

        function usarCuentaDemo(evento) {
            const boton = evento.currentTarget;
            if (campoUsuario && boton.dataset.usuario !== undefined) {
                campoUsuario.value = boton.dataset.usuario;
            }
            if (campoClave && boton.dataset.clave !== undefined) {
                campoClave.value = boton.dataset.clave;
            }
            limpiarErrores();
            if (botonIngresar) botonIngresar.focus();
        }

        formulario.addEventListener("submit", iniciarSesion);
        if (casillaMostrar) casillaMostrar.addEventListener("change", alternarClave);
        if (campoUsuario) campoUsuario.addEventListener("input", limpiarErrores);
        if (campoClave) campoClave.addEventListener("input", limpiarErrores);

        for (const boton of document.querySelectorAll("[data-demo]")) {
            boton.addEventListener("click", usarCuentaDemo);
        }

        if (segundosDeBloqueo() > 0) {
            actualizarBloqueo();
            temporizador = setInterval(actualizarBloqueo, 1000);
        }
    }

    /* ===== Arranque ===== */
    const formLogin = buscarElemento("#form-login");

    if (formLogin) {
        prepararLogin(formLogin);
    } else {
        protegerPagina();
        window.addEventListener("pageshow", revisarAlVolver);
        const botonSalir = buscarElemento("#btnSalir");
        if (botonSalir) {
            botonSalir.addEventListener("click", cerrarSesion);
        }
    }
})();
