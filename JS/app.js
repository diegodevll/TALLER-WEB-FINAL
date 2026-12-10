/* ===== 1. SEMANA 11 · constantes, variables y consola ===== */
const NOMBRE_PROYECTO = "RIOD GAMES";
const LIMITE_NOMBRE = 60;
const MAX_UNIDADES = 5;           // máximo de copias por juego en el carrito
const CLAVE_CARRITO = "riod-carrito";
let totalEventos = 0;             // let: su valor cambia

// Registra en la consola los eventos importantes (diagnóstico con F12).
function registrarEvento(texto) {
    totalEventos++;
    console.log(`[Evento #${totalEventos}] ${texto}`);
}

// Demo para exponer: tipos de datos y diferencia entre let y const.
function demoVariables() {
    const pi = 3.1416;
    console.group("Demo de variables (F12)");
    console.log("pi:", pi, typeof pi, "| '5' + 3 =", "5" + 3, "| Number('5') + 3 =", Number("5") + 3);
    try {
        pi = 3;
    } catch (error) {
        console.log("Resultado esperado (una const no se reasigna):", error.message);
    }
    console.groupEnd();
}

/* ===== 2. SEMANA 12 · arreglos y objetos (datos de la tienda) ===== */
const METODOS_PAGO = {
    tarjeta: { nombre: "Tarjeta de crédito / débito", msg: "Pagarás con Visa, Mastercard o American Express." },
    yape: { nombre: "Yape", msg: "Recibirás el código QR de Yape para pagar desde tu celular." },
    plin: { nombre: "Plin", msg: "Recibirás el código QR de Plin para pagar desde tu celular." },
    pagoefectivo: { nombre: "PagoEfectivo", msg: "Generaremos un código (CIP) para que pagues en agentes o bancas." }
};
const CUPONES = { RIOD10: 0.10 };   // código → porcentaje de descuento

// Arreglo de objetos: el catálogo de la tienda. Precios en soles (S/), IGV incluido.
// "antes" es el precio regular: si es 0, el juego no está en oferta.
// Las páginas (tabla, fichas, carrito) se GENERAN desde este arreglo.
const juegos = [
    { id: "cyberpunk-2077", titulo: "Cyberpunk 2077", imagen: "Cyberpunk_2077.png", genero: "RPG / Acción", precio: 149.90, antes: 199.90, plataformas: ["PC", "PlayStation 5", "Xbox Series X"], desarrollador: "CD Projekt Red", esrb: "M (Mature 17+)" },
    { id: "zelda", titulo: "The Legend of Zelda: Tears of the Kingdom", imagen: "zelda.png", genero: "Aventura / Acción", precio: 259.90, antes: 0, plataformas: ["Nintendo Switch"], desarrollador: "Nintendo EPD", esrb: "E10+ (Everyone 10+)" },
    { id: "elden-ring", titulo: "Elden Ring", imagen: "eldenring.png", genero: "Soulslike / RPG", precio: 189.90, antes: 229.90, plataformas: ["PC", "PlayStation 4/5", "Xbox One/Series X"], desarrollador: "FromSoftware", esrb: "M (Mature 17+)" },
    { id: "god-of-war", titulo: "God of War Ragnarök", imagen: "god of war ragnarok.jpeg", genero: "Acción / Aventura", precio: 199.90, antes: 0, plataformas: ["PC", "PlayStation 4", "PlayStation 5"], desarrollador: "Santa Monica Studio", esrb: "M (Mature 17+)" },
    { id: "red-dead-redemption-2", titulo: "Red Dead Redemption 2", imagen: "red dead redemption 2.jpeg", genero: "Mundo Abierto / Acción", precio: 129.90, antes: 189.90, plataformas: ["PC", "PlayStation 4", "Xbox One"], desarrollador: "Rockstar Games", esrb: "M (Mature 17+)" },
    { id: "hollow-knight", titulo: "Hollow Knight", imagen: "hollow knight.jpeg", genero: "Metroidvania / Indie", precio: 54.90, antes: 0, plataformas: ["PC", "Nintendo Switch", "PlayStation 4", "Xbox One"], desarrollador: "Team Cherry", esrb: "E10+ (Everyone 10+)" },
    { id: "ea-sports-fc-24", titulo: "EA SPORTS FC 24", imagen: "ea sport 2024.jpeg", genero: "Deportes / Simulación", precio: 169.90, antes: 0, plataformas: ["PC", "PS4/PS5", "Xbox One/Series X", "Switch"], desarrollador: "EA Vancouver / EA Romania", esrb: "E (Everyone)" },
    { id: "gta-v", titulo: "Grand Theft Auto V", imagen: "gta v.jpeg", genero: "Mundo Abierto / Acción", precio: 79.90, antes: 119.90, plataformas: ["PC", "PlayStation 4/5", "Xbox One/Series X"], desarrollador: "Rockstar North", esrb: "M (Mature 17+)" },
    { id: "minecraft", titulo: "Minecraft", imagen: "micrefat.jpeg", genero: "Sandbox / Supervivencia", precio: 99.90, antes: 0, plataformas: ["PC", "PlayStation", "Xbox", "Nintendo Switch"], desarrollador: "Mojang Studios", esrb: "E10+ (Everyone 10+)" },
    { id: "resident-evil-4", titulo: "Resident Evil 4 Remake", imagen: "resident 4 remake.jpeg", genero: "Survival Horror / Acción", precio: 169.90, antes: 209.90, plataformas: ["PC", "PlayStation 4/5", "Xbox Series X"], desarrollador: "Capcom", esrb: "M (Mature 17+)" }
];

// Descripciones de ejemplo: edítalas con los datos reales del equipo.
const equipo = [
    { nombre: "JANAMPA JAULIS DIEGO", rol: "Arquitectura Web & Coordinación", icono: "🧭", detalle: "Define la estructura de las páginas de la tienda y coordina el trabajo del equipo." },
    { nombre: "JIMENEZ MORENO SEBASTIAN", rol: "Diseño CSS & Estilos Globales", icono: "🎨", detalle: "Responsable de la hoja de estilos, los colores y las animaciones." },
    { nombre: "LLANQUE VERASTEGUI AYRTON", rol: "Ficha Técnica & Multimedia", icono: "🎬", detalle: "Encargado de las fichas técnicas y de los tráileres integrados." },
    { nombre: "CALDERON HUAMAN ABEL", rol: "Formularios & UI", icono: "🧩", detalle: "Diseña el formulario de pedido y los elementos de la interfaz." },
    { nombre: "ITALO ALCEDO ASCA", rol: "QA & Documentación", icono: "✅", detalle: "Revisa el funcionamiento de la tienda y documenta el proyecto." }
];
const consejos = [
    "Revisa la clasificación ESRB antes de comprar un título.",
    "Filtra la tienda por plataforma para ver solo lo que puedes jugar.",
    "Los juegos con etiqueta de oferta bajan de precio por tiempo limitado.",
    "Usa el cupón RIOD10 al finalizar tu compra para un 10% extra de descuento.",
    "Mira el tráiler en la ficha técnica antes de decidir tu compra."
];

/* ===== 3. SEMANA 13 · selección de elementos (null si no existen en la página) ===== */
const $ = (selector) => document.querySelector(selector);
const btnMenu = $("#btnMenu"), menu = $("#menu"), ventana = $("#ventana");
const btnSaludar = $("#btnSaludar"), btnPresupuesto = $("#btnPresupuesto"), btnConsejo = $("#btnConsejo");
const tablaJuegos = $("#tabla-juegos"), cuerpoTabla = $("#cuerpo-tabla"), buscador = $("#buscador");
const filtroPlataforma = $("#filtro-plataforma"), filtroOrden = $("#filtro-orden"), filtroOfertas = $("#filtro-ofertas");
const btnLimpiarFiltros = $("#btnLimpiarFiltros");
const cuerpoCarrito = $("#cuerpo-carrito"), form = $("#form-pedido");
const campoNombre = $("#nombre"), campoEmail = $("#email"), campoMetodo = $("#metodo"), campoTerminos = $("#terminos");
const campoCupon = $("#cupon"), btnCupon = $("#btnCupon"), btnVaciarCarrito = $("#btnVaciarCarrito");

// textContent es seguro: no interpreta HTML (nunca se usa innerHTML con texto del usuario).
function setTexto(id, valor) {
    const elemento = $("#" + id);
    if (elemento) {
        elemento.textContent = valor;
    }
}

function formatoPrecio(valor) {
    return "S/ " + valor.toFixed(2);
}

function buscarJuego(id) {
    return juegos.find((candidato) => candidato.id === id);
}

function porcentajeDescuento(juego) {
    return juego.antes > 0 ? Math.round((1 - juego.precio / juego.antes) * 100) : 0;
}

function crearIcono(clases) {
    const icono = document.createElement("i");
    icono.className = clases;
    return icono;
}

function crearListaDatos(pares) {
    const lista = document.createElement("ul");
    for (const [etiqueta, valor] of pares) {
        const item = document.createElement("li");
        const negrita = document.createElement("strong");
        negrita.textContent = etiqueta + ": ";
        item.append(negrita, valor);
        lista.appendChild(item);
    }
    return lista;
}

// Etiqueta de precio: precio actual, y si hay oferta el precio anterior tachado y el % de descuento.
function crearEtiquetaPrecio(juego) {
    const caja = document.createElement("span");
    caja.classList.add("precio-bloque");
    const precio = document.createElement("span");
    precio.classList.add("precio");
    precio.textContent = formatoPrecio(juego.precio);
    if (juego.antes > 0) {
        const oferta = document.createElement("span");
        oferta.classList.add("badge", "badge-oferta");
        oferta.textContent = `-${porcentajeDescuento(juego)}%`;
        const anterior = document.createElement("s");
        anterior.classList.add("precio-anterior");
        anterior.textContent = formatoPrecio(juego.antes);
        caja.append(oferta, anterior);
    }
    caja.appendChild(precio);
    return caja;
}

function crearBotonComprar(juego, texto) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.classList.add("btn-comprar");
    boton.dataset.comprar = juego.id;
    boton.setAttribute("aria-label", `Agregar ${juego.titulo} al carrito`);
    boton.append(crearIcono("fa-solid fa-cart-plus"), " " + (texto || "Comprar"));
    return boton;
}

// Rellena la ventana flotante (<dialog>) y la abre con showModal().
function abrirVentana(titulo, contenidos, enlaceHref) {
    setTexto("tituloVentana", titulo);
    const cuerpo = $("#cuerpoVentana");
    cuerpo.textContent = "";                 // vacía el contenido anterior
    cuerpo.append(...contenidos);
    const enlace = $("#enlaceVentana");
    if (enlace && enlaceHref) {
        enlace.setAttribute("href", enlaceHref);
    }
    ventana.showModal();
}

/* ===== 4. SEMANA 14 · menú responsivo y ventana flotante (<dialog>) ===== */
// click en ☰ → alternarMenu() → classList.toggle("abierto") en nav.menu
function alternarMenu() {
    const abierto = menu.classList.toggle("abierto");          // true si agregó la clase
    btnMenu.setAttribute("aria-expanded", abierto);
    btnMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    btnMenu.textContent = abierto ? "✕" : "☰";
    registrarEvento("Menú " + (abierto ? "abierto" : "cerrado"));
}

// click en una opción del menú → cerrarMenu() → classList.remove("abierto")
function cerrarMenu() {
    menu.classList.remove("abierto");
    btnMenu.setAttribute("aria-expanded", false);
    btnMenu.setAttribute("aria-label", "Abrir menú");
    btnMenu.textContent = "☰";
}

// click en ✕ o en "Cerrar" → cerrarVentana() → dialog.close()
function cerrarVentana() {
    ventana.close();
}

// click en el fondo oscuro: el clic cae en el <dialog> mismo, no en su contenido.
function cerrarSiClicFuera(evento) {
    if (evento.target === evento.currentTarget) {
        evento.currentTarget.close();
    }
}

if (btnMenu && menu) {
    btnMenu.addEventListener("click", alternarMenu);           // sin paréntesis
    for (const enlace of menu.querySelectorAll("a")) {         // al elegir una opción se cierra
        enlace.addEventListener("click", cerrarMenu);
    }
}

if (ventana) {
    for (const boton of ventana.querySelectorAll("[data-cerrar]")) {
        boton.addEventListener("click", cerrarVentana);
    }
    ventana.addEventListener("click", cerrarSiClicFuera);
    // La tecla Esc cierra el <dialog> sin código extra (comportamiento nativo).
}

/* ===== 5. CARRITO DE COMPRAS (todas las páginas) ===== */
// El carrito es un arreglo de objetos { id, cant } guardado en localStorage,
// así se mantiene al cambiar de página. Si el navegador lo bloquea, vive en memoria.
let carrito = [];
let cuponActivo = null;           // { codigo, porcentaje } o null
let panelCarrito = null;          // <dialog> del carrito (se crea con JS)
let avisoTemporal = null;         // temporizador del aviso

function cargarCarrito() {
    try {
        const guardado = JSON.parse(localStorage.getItem(CLAVE_CARRITO));
        if (Array.isArray(guardado)) {
            // Solo se aceptan juegos que existen y cantidades válidas.
            carrito = guardado.filter((item) => item && buscarJuego(item.id) &&
                Number.isInteger(item.cant) && item.cant > 0 && item.cant <= MAX_UNIDADES);
        }
    } catch (error) {
        console.log("No se pudo leer el carrito guardado:", error.message);
    }
}

function guardarCarrito() {
    try {
        localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    } catch (error) {
        console.log("No se pudo guardar el carrito:", error.message);
    }
}

function mostrarAviso(texto) {
    let aviso = $("#aviso");
    if (!aviso) {
        aviso = document.createElement("div");
        aviso.id = "aviso";
        aviso.classList.add("aviso");
        aviso.setAttribute("role", "status");
        aviso.setAttribute("aria-live", "polite");
        document.body.appendChild(aviso);
    }
    aviso.textContent = texto;
    aviso.classList.add("visible");
    clearTimeout(avisoTemporal);
    avisoTemporal = setTimeout(() => aviso.classList.remove("visible"), 2400);
}

// Acumuladores: unidades, precio regular, ahorro por ofertas, cupón y total.
function calcularTotales() {
    let unidades = 0;
    let regular = 0;
    let subtotal = 0;
    for (const item of carrito) {
        const juego = buscarJuego(item.id);
        unidades += item.cant;
        regular += (juego.antes > 0 ? juego.antes : juego.precio) * item.cant;
        subtotal += juego.precio * item.cant;
    }
    const descCupon = cuponActivo ? subtotal * cuponActivo.porcentaje : 0;
    return {
        unidades,
        regular,
        ahorroOfertas: regular - subtotal,
        descCupon,
        total: subtotal - descCupon
    };
}

function agregarAlCarrito(id) {
    const juego = buscarJuego(id);
    if (!juego) {
        console.log("Juego no encontrado:", id);
        return;
    }
    const existente = carrito.find((item) => item.id === id);
    if (existente && existente.cant >= MAX_UNIDADES) {
        mostrarAviso(`Máximo ${MAX_UNIDADES} copias de ${juego.titulo} por pedido.`);
        return;
    }
    if (existente) {
        existente.cant++;
    } else {
        carrito.push({ id: id, cant: 1 });
    }
    registrarEvento("Agregado al carrito: " + juego.titulo);
    guardarCarrito();
    actualizarCarrito();
    mostrarAviso(`✔ ${juego.titulo} se agregó al carrito.`);
}

function cambiarCantidad(id, cambio) {
    const item = carrito.find((candidato) => candidato.id === id);
    if (!item) {
        return;
    }
    const nueva = item.cant + cambio;
    if (nueva < 1) {
        quitarDelCarrito(id);
        return;
    }
    if (nueva > MAX_UNIDADES) {
        mostrarAviso(`Máximo ${MAX_UNIDADES} copias por juego.`);
        return;
    }
    item.cant = nueva;
    guardarCarrito();
    actualizarCarrito();
}

function quitarDelCarrito(id) {
    const posicion = carrito.findIndex((item) => item.id === id);
    if (posicion !== -1) {
        carrito.splice(posicion, 1);                 // quita del arreglo
        registrarEvento("Quitado del carrito: " + id);
        guardarCarrito();
        actualizarCarrito();
    }
}

function vaciarCarrito() {
    carrito.length = 0;
    cuponActivo = null;
    guardarCarrito();
    actualizarCarrito();
}

function crearBotonCantidad(texto, etiqueta, accion) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.classList.add("btn-cantidad");
    boton.textContent = texto;
    boton.setAttribute("aria-label", etiqueta);
    boton.addEventListener("click", accion);
    return boton;
}

function crearControlCantidad(item, juego) {
    const caja = document.createElement("span");
    caja.classList.add("control-cantidad");
    const cantidad = document.createElement("strong");
    cantidad.textContent = item.cant;
    caja.append(
        crearBotonCantidad("−", `Quitar una copia de ${juego.titulo}`, () => cambiarCantidad(item.id, -1)),
        cantidad,
        crearBotonCantidad("+", `Agregar una copia de ${juego.titulo}`, () => cambiarCantidad(item.id, 1))
    );
    return caja;
}

// Crea el panel lateral del carrito (<dialog>) una sola vez por página.
function crearPanelCarrito() {
    panelCarrito = document.createElement("dialog");
    panelCarrito.classList.add("ventana", "panel-carrito");
    panelCarrito.setAttribute("aria-labelledby", "tituloCarrito");
    panelCarrito.innerHTML = `
        <div class="contenido">
            <button type="button" class="cerrar" data-cerrar-carrito aria-label="Cerrar carrito">✕</button>
            <h3 id="tituloCarrito"><i class="fa-solid fa-cart-shopping"></i> Tu carrito</h3>
            <ul id="panel-lista" class="panel-lista"></ul>
            <p id="panel-vacio" class="mensaje-vacio">Tu carrito está vacío. ¡Agrega tu próximo juego!</p>
            <p id="panel-total-linea" class="panel-total">Total: <strong id="panel-total">S/ 0.00</strong></p>
            <div class="hero-buttons" style="justify-content: flex-start;">
                <a href="carrito.html" id="panel-pagar" class="btn-comprar"><i class="fa-solid fa-credit-card"></i> Finalizar compra</a>
                <button type="button" class="btn-secondary" data-cerrar-carrito>Seguir comprando</button>
            </div>
        </div>`;
    document.body.appendChild(panelCarrito);
    for (const boton of panelCarrito.querySelectorAll("[data-cerrar-carrito]")) {
        boton.addEventListener("click", () => panelCarrito.close());
    }
    panelCarrito.addEventListener("click", cerrarSiClicFuera);
}

function abrirCarrito() {
    registrarEvento("Abrir panel del carrito");
    actualizarCarrito();
    panelCarrito.showModal();
}

function dibujarPanelCarrito() {
    const lista = $("#panel-lista");
    lista.textContent = "";
    for (const item of carrito) {
        const juego = buscarJuego(item.id);
        const li = document.createElement("li");

        const imagen = document.createElement("img");
        imagen.src = "img/" + juego.imagen;
        imagen.alt = "Carátula de " + juego.titulo;
        imagen.classList.add("img-circular", "img-mini");

        const datos = document.createElement("span");
        datos.classList.add("panel-datos");
        const titulo = document.createElement("strong");
        titulo.textContent = juego.titulo;
        const subtotal = document.createElement("span");
        subtotal.textContent = `${item.cant} × ${formatoPrecio(juego.precio)} = ${formatoPrecio(juego.precio * item.cant)}`;
        datos.append(titulo, subtotal, crearControlCantidad(item, juego));

        const quitar = document.createElement("button");
        quitar.type = "button";
        quitar.classList.add("btn-quitar");
        quitar.setAttribute("aria-label", `Quitar ${juego.titulo} del carrito`);
        quitar.appendChild(crearIcono("fa-solid fa-trash"));
        quitar.addEventListener("click", () => quitarDelCarrito(item.id));

        li.append(imagen, datos, quitar);
        lista.appendChild(li);
    }
    const hayItems = carrito.length > 0;
    $("#panel-vacio").classList.toggle("oculto", hayItems);
    $("#panel-total-linea").classList.toggle("oculto", !hayItems);
    $("#panel-pagar").classList.toggle("oculto", !hayItems);
    setTexto("panel-total", formatoPrecio(calcularTotales().total));
}

// Refresca TODO lo que muestra el carrito: contadores de la barra, panel y página de pago.
function actualizarCarrito() {
    const totales = calcularTotales();
    for (const contador of document.querySelectorAll(".carrito-cant")) {
        contador.textContent = totales.unidades;
        contador.classList.toggle("oculto", totales.unidades === 0);
    }
    for (const monto of document.querySelectorAll(".carrito-total")) {
        monto.textContent = totales.unidades > 0 ? formatoPrecio(totales.total) : "";
    }
    if (panelCarrito) {
        dibujarPanelCarrito();
    }
    if (cuerpoCarrito) {
        dibujarPaginaCarrito();
    }
    renderizarPrecios();
}

// Rellena los bloques <div class="precio-box" data-precio-id="..."> con precio y botón.
function renderizarPrecios() {
    for (const caja of document.querySelectorAll(".precio-box[data-precio-id]")) {
        if (caja.childElementCount > 0) {
            continue;                      // ya está dibujado
        }
        const juego = buscarJuego(caja.dataset.precioId);
        if (juego) {
            caja.append(crearEtiquetaPrecio(juego), crearBotonComprar(juego, "Agregar al carrito"));
        }
    }
}

// Un solo "escuchador" para todos los botones Comprar y para abrir el carrito.
document.addEventListener("click", (evento) => {
    const comprar = evento.target.closest("[data-comprar]");
    if (comprar) {
        agregarAlCarrito(comprar.dataset.comprar);
        return;
    }
    if (evento.target.closest(".btn-carrito, [data-abrir-carrito]")) {
        abrirCarrito();
    }
});

cargarCarrito();
crearPanelCarrito();

/* ===== 6. INICIO (index.html): prompt, confirm, alert, while, do...while ===== */
let ultimoConsejo = -1;

// click en "Saludar" → saludar() → textContent de #saludo
function saludar() {
    registrarEvento("Clic en 'Saludar'");
    let nombre = prompt("¿Cómo te llamas?", "Gamer");
    while (nombre !== null && nombre.trim() === "") {          // repite si lo deja vacío
        nombre = prompt("El nombre no puede estar vacío. ¿Cómo te llamas?");
    }
    if (nombre === null) {                                     // canceló
        alert("No hay problema, puedes presentarte cuando quieras.");
        return;
    }
    const saludo = $("#saludo");
    saludo.textContent = `¡Hola, ${nombre.trim()}! Bienvenido a ${NOMBRE_PROYECTO}.`;
    saludo.classList.add("mensaje-ok");
    if (confirm(`${nombre.trim()}, ¿quieres ver la tienda ahora?`)) {
        window.location.href = "listado.html";
    }
}

// click en "Calcular" → calcularPresupuesto() → textContent de #resultado-presupuesto
// Algoritmo: ordena los precios de menor a mayor y suma mientras alcance el presupuesto.
function calcularPresupuesto() {
    registrarEvento("Clic en 'Calcular presupuesto'");
    let entrada = prompt("¿Cuántos soles (S/) quieres gastar en videojuegos?");
    if (entrada === null) {
        return;
    }
    let presupuesto = Number(entrada);                         // prompt siempre devuelve texto
    while (entrada.trim() === "" || isNaN(presupuesto) || presupuesto <= 0 || presupuesto > 99999) {
        entrada = prompt("Dato no válido. Escribe un monto entre 1 y 99999:");
        if (entrada === null) {
            return;
        }
        presupuesto = Number(entrada);
    }

    const ordenados = [...juegos].sort((a, b) => a.precio - b.precio);
    const elegidos = [];
    let gastado = 0;
    for (const juego of ordenados) {
        if (gastado + juego.precio <= presupuesto) {
            gastado += juego.precio;
            elegidos.push(juego.titulo);
        }
    }

    const resultado = $("#resultado-presupuesto");
    if (elegidos.length === 0) {
        resultado.textContent = `Con ${formatoPrecio(presupuesto)} aún no alcanza para un juego (el más barato cuesta ${formatoPrecio(ordenados[0].precio)}).`;
    } else {
        resultado.textContent = `Con ${formatoPrecio(presupuesto)} te llevas ${elegidos.length} juego(s): ${elegidos.join(", ")}. Total: ${formatoPrecio(gastado)}.`;
    }
    resultado.classList.add("mensaje-ok");
}

// click en "Mostrar consejo" → mostrarConsejo() → textContent de #consejo-texto
function mostrarConsejo() {
    let indice;
    do {
        indice = Math.floor(Math.random() * consejos.length);
    } while (indice === ultimoConsejo);                        // distinto al anterior
    ultimoConsejo = indice;
    setTexto("consejo-texto", consejos[indice]);
}

if (btnSaludar && btnPresupuesto && btnConsejo) {
    btnSaludar.addEventListener("click", saludar);
    btnPresupuesto.addEventListener("click", calcularPresupuesto);
    btnConsejo.addEventListener("click", mostrarConsejo);
}

/* ===== 7. TIENDA (listado.html) ===== */
function crearCelda(texto) {
    const celda = document.createElement("td");
    celda.textContent = texto;
    return celda;
}

// Crea UNA fila de la tabla a partir de un objeto del arreglo (createElement + append).
function crearFila(juego) {
    const fila = document.createElement("tr");

    const celdaImagen = document.createElement("td");
    const imagen = document.createElement("img");
    imagen.src = "img/" + juego.imagen;
    imagen.alt = "Carátula de " + juego.titulo;
    imagen.loading = "lazy";
    imagen.classList.add("img-circular");
    celdaImagen.appendChild(imagen);

    const celdaTitulo = document.createElement("th");
    celdaTitulo.scope = "row";
    const negrita = document.createElement("strong");
    negrita.textContent = juego.titulo;
    celdaTitulo.appendChild(negrita);

    const celdaPrecio = document.createElement("td");
    celdaPrecio.appendChild(crearEtiquetaPrecio(juego));

    const enlace = document.createElement("a");
    enlace.href = "detalle.html#" + juego.id;
    enlace.classList.add("btn-tabla");
    enlace.textContent = "Ver Ficha Técnica";
    const vista = document.createElement("button");
    vista.type = "button";
    vista.classList.add("btn-secondary", "btn-mini");
    vista.textContent = "Vista rápida";
    vista.addEventListener("click", () => verVistaRapida(juego.id));
    const comprar = crearBotonComprar(juego);
    comprar.classList.add("btn-mini");
    const celdaAccion = document.createElement("td");
    celdaAccion.classList.add("celda-acciones");
    celdaAccion.append(comprar, document.createElement("br"), enlace, document.createElement("br"), vista);

    fila.append(celdaImagen, celdaTitulo, crearCelda(juego.plataformas.join(", ")),
                crearCelda(juego.genero), celdaPrecio, celdaAccion);
    return fila;
}

function obtenerFamilia(plataforma) {
    if (plataforma.includes("PlayStation") || plataforma.includes("PS")) {
        return "PlayStation";
    } else if (plataforma.includes("Xbox")) {
        return "Xbox";
    } else if (plataforma.includes("Switch") || plataforma.includes("Nintendo")) {
        return "Nintendo";
    }
    return plataforma === "PC" ? "PC" : "Otras";
}

function familiasDe(juego) {
    const familias = [];                                       // arreglo sin repetidos
    for (const plataforma of juego.plataformas) {
        const familia = obtenerFamilia(plataforma);
        if (!familias.includes(familia)) {
            familias.push(familia);
        }
    }
    return familias;
}

function actualizarResumen() {
    const familias = [];
    let ofertas = 0;
    let masBarato = juegos[0];                                 // mínimo

    for (const juego of juegos) {
        if (juego.antes > 0) {
            ofertas++;
        }
        for (const familia of familiasDe(juego)) {
            if (!familias.includes(familia)) {
                familias.push(familia);
            }
        }
        if (juego.precio < masBarato.precio) {
            masBarato = juego;
        }
    }
    setTexto("total-juegos", juegos.length);
    setTexto("total-ofertas", ofertas);
    setTexto("precio-minimo", formatoPrecio(masBarato.precio));
    setTexto("total-plataformas", familias.length);
    setTexto("info-plataformas", `Plataformas disponibles: ${familias.join(", ")}.`);
    setTexto("info-barato", `Juego más barato: ${masBarato.titulo} (${formatoPrecio(masBarato.precio)}).`);
}

// input / change en los filtros → aplicarFiltros() → vuelve a dibujar las filas
function aplicarFiltros() {
    const texto = buscador.value.trim().toLowerCase();
    let lista = juegos.filter((juego) => {
        const coincideTexto = juego.titulo.toLowerCase().includes(texto);
        const coincidePlataforma = filtroPlataforma.value === "todas" || familiasDe(juego).includes(filtroPlataforma.value);
        const coincideOferta = !filtroOfertas.checked || juego.antes > 0;
        return coincideTexto && coincidePlataforma && coincideOferta;
    });

    switch (filtroOrden.value) {
        case "menor": lista.sort((a, b) => a.precio - b.precio); break;
        case "mayor": lista.sort((a, b) => b.precio - a.precio); break;
        case "az": lista.sort((a, b) => a.titulo.localeCompare(b.titulo, "es")); break;
        default: break;                                        // orden original
    }

    cuerpoTabla.textContent = "";
    for (const juego of lista) {
        cuerpoTabla.appendChild(crearFila(juego));
    }
    setTexto("contador-resultados", `Mostrando ${lista.length} de ${juegos.length} juegos`);
    $("#sin-resultados").classList.toggle("oculto", lista.length > 0);
}

function limpiarFiltros() {
    buscador.value = "";
    filtroPlataforma.value = "todas";
    filtroOrden.value = "defecto";
    filtroOfertas.checked = false;
    aplicarFiltros();
}

// click en "Vista rápida" → verVistaRapida() → contenido del <dialog> + showModal()
function verVistaRapida(id) {
    registrarEvento("Vista rápida de: " + id);
    const juego = buscarJuego(id);
    if (!juego) {
        console.log("Juego no encontrado:", id);
        return;
    }
    const caja = document.createElement("div");
    caja.classList.add("precio-bloque", "precio-ventana");
    caja.append(crearEtiquetaPrecio(juego), crearBotonComprar(juego, "Agregar al carrito"));
    abrirVentana(juego.titulo, [
        caja,
        crearListaDatos([
            ["Género", juego.genero],
            ["Plataformas", juego.plataformas.join(", ")],
            ["Desarrollador", juego.desarrollador],
            ["Clasificación ESRB", juego.esrb]
        ])
    ], "detalle.html#" + juego.id);
}

function iniciarTienda() {
    // Si llegas desde el inicio con ?plataforma=PC&oferta=1, los filtros ya vienen aplicados.
    const parametros = new URLSearchParams(window.location.search);
    const plataforma = parametros.get("plataforma");
    if ([...filtroPlataforma.options].some((opcion) => opcion.value === plataforma)) {
        filtroPlataforma.value = plataforma;
    }
    filtroOfertas.checked = parametros.get("oferta") === "1";
    actualizarResumen();
    aplicarFiltros();
}

if (tablaJuegos && cuerpoTabla && buscador && filtroPlataforma && filtroOrden && filtroOfertas && btnLimpiarFiltros) {
    iniciarTienda();
    buscador.addEventListener("input", aplicarFiltros);
    filtroPlataforma.addEventListener("change", aplicarFiltros);
    filtroOrden.addEventListener("change", aplicarFiltros);
    filtroOfertas.addEventListener("change", aplicarFiltros);
    btnLimpiarFiltros.addEventListener("click", limpiarFiltros);
}

/* ===== 8. FICHAS TÉCNICAS (detalle.html) ===== */
// click en "Ocultar tráiler" → alternarTrailer() → classList + src del iframe
function alternarTrailer(boton) {
    const contenedor = $("#" + boton.dataset.video);
    const iframe = contenedor.querySelector("iframe");
    const estabaOculto = contenedor.classList.contains("oculto");

    if (estabaOculto) {
        iframe.src = iframe.dataset.src;           // restaura el video
    } else {
        iframe.dataset.src = iframe.src;           // guarda la dirección
        iframe.src = "about:blank";                // detiene video y audio
    }
    contenedor.classList.toggle("oculto", !estabaOculto);
    boton.textContent = estabaOculto ? "Ocultar tráiler" : "Mostrar tráiler";
}

for (const boton of document.querySelectorAll(".btn-trailer")) {
    boton.addEventListener("click", () => alternarTrailer(boton));
}

/* ===== 9. CARRITO Y PEDIDO (carrito.html): submit, validación, DOM ===== */
// Dibuja la tabla del carrito y el resumen de totales.
function dibujarPaginaCarrito() {
    cuerpoCarrito.textContent = "";
    for (const item of carrito) {
        const juego = buscarJuego(item.id);
        const fila = document.createElement("tr");

        const celdaImagen = document.createElement("td");
        const imagen = document.createElement("img");
        imagen.src = "img/" + juego.imagen;
        imagen.alt = "Carátula de " + juego.titulo;
        imagen.classList.add("img-circular");
        celdaImagen.appendChild(imagen);

        const celdaTitulo = document.createElement("th");
        celdaTitulo.scope = "row";
        const enlace = document.createElement("a");
        enlace.href = "detalle.html#" + juego.id;
        enlace.classList.add("enlace-juego");
        enlace.textContent = juego.titulo;
        celdaTitulo.appendChild(enlace);

        const celdaPrecio = document.createElement("td");
        celdaPrecio.appendChild(crearEtiquetaPrecio(juego));

        const celdaCantidad = document.createElement("td");
        celdaCantidad.appendChild(crearControlCantidad(item, juego));

        const celdaSubtotal = crearCelda(formatoPrecio(juego.precio * item.cant));
        celdaSubtotal.classList.add("precio");

        const quitar = document.createElement("button");
        quitar.type = "button";
        quitar.classList.add("btn-quitar");
        quitar.setAttribute("aria-label", `Quitar ${juego.titulo} del carrito`);
        quitar.appendChild(crearIcono("fa-solid fa-trash"));
        quitar.addEventListener("click", () => quitarDelCarrito(item.id));
        const celdaQuitar = document.createElement("td");
        celdaQuitar.appendChild(quitar);

        fila.append(celdaImagen, celdaTitulo, celdaPrecio, celdaCantidad, celdaSubtotal, celdaQuitar);
        cuerpoCarrito.appendChild(fila);
    }

    const totales = calcularTotales();
    const hayItems = carrito.length > 0;
    $("#carrito-tabla").classList.toggle("oculto", !hayItems);
    $("#carrito-vacio").classList.toggle("oculto", hayItems);
    $("#carrito-resumen").classList.toggle("oculto", !hayItems);
    $("#carrito-pago").classList.toggle("oculto", !hayItems);
    setTexto("res-unidades", totales.unidades);
    setTexto("res-regular", formatoPrecio(totales.regular));
    setTexto("res-ofertas", "− " + formatoPrecio(totales.ahorroOfertas));
    setTexto("res-cupon", "− " + formatoPrecio(totales.descCupon));
    $("#fila-cupon").classList.toggle("oculto", cuponActivo === null);
    setTexto("res-total", formatoPrecio(totales.total));
    setTexto("pago-total", formatoPrecio(totales.total));
}

function aplicarCupon() {
    const codigo = campoCupon.value.trim().toUpperCase();
    const mensaje = $("#msg-cupon");
    mensaje.classList.remove("mensaje-ok");
    if (codigo === "") {
        mensaje.textContent = "Escribe un código de cupón.";
    } else if (CUPONES[codigo] === undefined) {
        cuponActivo = null;
        mensaje.textContent = "Ese cupón no existe o ya venció.";
    } else {
        cuponActivo = { codigo: codigo, porcentaje: CUPONES[codigo] };
        mensaje.textContent = `Cupón ${codigo} aplicado: ${Math.round(CUPONES[codigo] * 100)}% de descuento.`;
        mensaje.classList.add("mensaje-ok");
    }
    actualizarCarrito();
}

// Muestra u oculta el error DENTRO de la página. Mensaje vacío = campo correcto.
function revisar(campo, idError, mensaje) {
    campo.classList.toggle("error", mensaje !== "");
    setTexto(idError, mensaje);
    return mensaje === "";
}

const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Patrón VALIDACIÓN: devuelve true solo si todos los campos son correctos.
function validarPedido() {
    const nombre = campoNombre.value.trim();
    let errorNombre = "";
    let errorEmail = "";

    if (nombre.length < 2 || nombre.length > LIMITE_NOMBRE) {
        errorNombre = `El nombre debe tener entre 2 y ${LIMITE_NOMBRE} caracteres.`;
    }
    if (campoEmail.value.trim() === "") {
        errorEmail = "Escribe tu correo: ahí enviaremos tus claves.";
    } else if (!PATRON_EMAIL.test(campoEmail.value.trim())) {
        errorEmail = "Escribe un correo válido, por ejemplo nombre@correo.com.";
    }

    const resultados = [
        revisar(campoNombre, "error-nombre", errorNombre),
        revisar(campoEmail, "error-email", errorEmail),
        revisar(campoMetodo, "error-metodo", campoMetodo.value === "" ? "Elige un método de pago." : ""),
        revisar(campoTerminos, "error-terminos", campoTerminos.checked ? "" : "Debes aceptar los términos de compra.")
    ];
    return !resultados.includes(false);
}

function actualizarContadorNombre() {
    setTexto("contador-nombre", `${campoNombre.value.length}/${LIMITE_NOMBRE} caracteres`);
    campoNombre.classList.remove("error");
}

function elegirMetodo() {
    const elegido = METODOS_PAGO[campoMetodo.value];
    setTexto("msg-metodo", elegido ? elegido.msg : "");
    revisar(campoMetodo, "error-metodo", "");
}

// submit → confirmarPedido() → valida, confirma, muestra el resumen y vacía el carrito
function confirmarPedido(evento) {
    evento.preventDefault();                       // evita que la página se recargue
    registrarEvento("Envío del formulario de pedido");
    setTexto("msg-pedido", "");
    if (carrito.length === 0) {
        setTexto("msg-pedido", "Tu carrito está vacío: agrega al menos un juego.");
        return;
    }
    if (!validarPedido()) {
        console.log("Formulario con errores: revisa los mensajes en rojo.");
        return;
    }

    const totales = calcularTotales();
    if (!confirm(`¿Confirmar tu pedido por ${formatoPrecio(totales.total)}?`)) {
        return;
    }

    const numero = "RG-" + String(Date.now()).slice(-6);
    const titulos = carrito.map((item) => `${buscarJuego(item.id).titulo} (x${item.cant})`);
    const lineaCupon = cuponActivo ? [["Cupón", `${cuponActivo.codigo} (− ${formatoPrecio(totales.descCupon)})`]] : [];
    const ticket = document.createElement("p");
    ticket.classList.add("card-icon");
    ticket.textContent = "🎮";
    abrirVentana("¡Pedido confirmado!", [
        ticket,
        crearListaDatos([
            ["N.º de pedido", numero],
            ["Cliente", campoNombre.value.trim()],
            ["Juegos", titulos.join(", ")],
            ["Método de pago", METODOS_PAGO[campoMetodo.value].nombre],
            ...lineaCupon,
            ["Total pagado", formatoPrecio(totales.total)]
        ]),
        Object.assign(document.createElement("p"), {
            textContent: `Enviaremos las claves de tus juegos a ${campoEmail.value.trim()}. (Prototipo académico: no se realiza ningún cobro real.)`
        })
    ]);
    vaciarCarrito();
    form.reset();
}

function confirmarVaciar() {
    if (carrito.length > 0 && confirm("¿Vaciar todo el carrito?")) {
        vaciarCarrito();
    }
}

// Después de limpiar el formulario, las ayudas vuelven a su estado inicial.
function restaurarVistas() {
    actualizarContadorNombre();
    setTexto("msg-metodo", "");
    const campos = [campoNombre, campoEmail, campoMetodo, campoTerminos];
    const errores = ["error-nombre", "error-email", "error-metodo", "error-terminos"];
    for (let i = 0; i < campos.length; i++) {
        revisar(campos[i], errores[i], "");
    }
}

// El evento "reset" ocurre ANTES de limpiar: esperamos un instante para leer los valores nuevos.
function restaurarVistasDespues() {
    setTimeout(restaurarVistas, 0);
}

if (form && cuerpoCarrito) {
    form.addEventListener("submit", confirmarPedido);
    form.addEventListener("reset", restaurarVistasDespues);
    campoNombre.addEventListener("input", actualizarContadorNombre);
    campoMetodo.addEventListener("change", elegirMetodo);
    btnCupon.addEventListener("click", aplicarCupon);
    campoCupon.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter") {
            evento.preventDefault();
            aplicarCupon();
        }
    });
    btnVaciarCarrito.addEventListener("click", confirmarVaciar);
    restaurarVistas();

    // Si llegas desde "Formas de pago" (?metodo=yape), el método viene elegido.
    const metodoUrl = new URLSearchParams(window.location.search).get("metodo");
    if (metodoUrl === "yape" || metodoUrl === "plin" || metodoUrl === "tarjeta" || metodoUrl === "pagoefectivo") {
        campoMetodo.value = metodoUrl;
        elegirMetodo();
    }
}

/* ===== 10. NOSOTROS (nosotros.html): ventana flotante del equipo ===== */
// click en una tarjeta → verIntegrante() → contenido del <dialog> + showModal()
function verIntegrante(indice) {
    const persona = equipo[indice];
    if (!persona) {
        console.log("No existe el integrante con índice", indice);
        return;
    }
    const icono = document.createElement("p");
    icono.classList.add("card-icon");
    icono.textContent = persona.icono;
    const rol = document.createElement("p");
    rol.classList.add("role-badge");
    rol.textContent = persona.rol;
    const detalle = document.createElement("p");
    detalle.textContent = persona.detalle;
    abrirVentana(persona.nombre, [icono, rol, detalle]);
}

for (const tarjeta of document.querySelectorAll(".team-card")) {
    tarjeta.addEventListener("click", () => verIntegrante(Number(tarjeta.dataset.indice)));
}
setTexto("stat-juegos", juegos.length);
setTexto("stat-integrantes", equipo.length);

/* ===== 11. ARRANQUE: dibuja precios y contadores, y diagnóstico en la consola ===== */
function avisarCarga() {
    console.log("La página terminó de cargar (evento load).");
}

actualizarCarrito();
console.log(`%c${NOMBRE_PROYECTO}`, "color:#00adb5; font-size:18px; font-weight:bold;");
console.info("Prueba en la consola: escribe  juegos  o  carrito  y presiona Enter.");
demoVariables();
window.addEventListener("load", avisarCarga);

