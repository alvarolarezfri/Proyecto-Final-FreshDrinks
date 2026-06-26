// Contenedor del DOM para los productos
const contenedorProductos = document.querySelector(".contenedor-productos");

let inventarioBebidas = [];

// ==================== CARRITO DE COMPRAS ==================== //
let carrito = JSON.parse(localStorage.getItem("carritoGuardado")) || [];

// ==================== API / FETCH ASYNC-AWAIT ==================== //
async function obtenerProductos() {
    try {
        const respuesta = await fetch("productos.json");
        if (!respuesta.ok) {
            throw new Error("No se pudo obtener el inventario de bebidas.");
        }
        inventarioBebidas = await respuesta.json();
        mostrarProductos();
    } catch (error) {
        console.error("Error al cargar la API:", error);
        if (contenedorProductos) {
            contenedorProductos.innerHTML = `<p style="color: red; font-size: 18px; text-align: center;">Error al cargar los productos. Por favor, intente más tarde.</p>`;
        }
    }
}

// ==================== RENDERIZADO DINÁMICO ==================== //
function mostrarProductos() {
    if (!contenedorProductos) return;
    contenedorProductos.innerHTML = "";
    
    inventarioBebidas.forEach(producto => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("card-producto");
        tarjeta.innerHTML = `
            <img src="${producto.img}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${producto.detalle}</p>
            <span>$${producto.precio}</span>
            <button class="btn-agregar" data-id="${producto.id}">Agregar</button>
        `;
        contenedorProductos.appendChild(tarjeta);
    });

    escucharBotones();
}

function escucharBotones() {
    const botones = document.querySelectorAll(".btn-agregar");
    botones.forEach(boton => {
        boton.addEventListener("click", (evento) => {
            const idProducto = parseInt(evento.target.getAttribute("data-id"));
            agregarAlCarrito(idProducto);
        });
    });
}

function agregarAlCarrito(id) {
    const productoSeleccionado = inventarioBebidas.find(producto => producto.id === id);
    if (productoSeleccionado) {
        carrito.push(productoSeleccionado);
        localStorage.setItem("carritoGuardado", JSON.stringify(carrito));
        
        // LLAMAMOS AL FEEDBACK VISUAL EXIGIDO POR LA RÚBRICA
        mostrarAlertaVisual(`¡${productoSeleccionado.nombre} agregado al carrito! 🛒`);
    }
}

// Función dinámica para crear el aviso en pantalla sin usar alert() nativo
function mostrarAlertaVisual(mensaje) {
    const contenedor = document.getElementById("notificacion-contenedor");
    if (!contenedor) return;

    // Creamos el elemento de la notificación
    const alerta = document.createElement("div");
    alerta.classList.add("toast-notificacion");
    alerta.innerText = mensaje;

    // Lo metemos en el contenedor flotante
    contenedor.appendChild(alerta);

    // Hacemos que desaparezca automáticamente después de 2 segundos
    setTimeout(() => {
        alerta.remove();
    }, 2000);
}

obtenerProductos();

// ==================== MENÚ HAMBURGUESA (MOBILE) ==================== //
const bar = document.getElementById('bar');
const nav = document.getElementById('navbar');
const closeBtn = document.querySelector('.close a');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
        e.preventDefault(); 
        nav.classList.remove('active');
    });
}

// ==================== REGISTRO DEL NEWSLETTER ==================== //
const formularioNewsletter = document.querySelector("#newsletter .form, #contacto .form");
const inputEmail = document.querySelector("#newsletter input, #contacto input");

let listaCorreos = JSON.parse(localStorage.getItem("suscriptoresNewsletter")) || [];

if (formularioNewsletter && inputEmail) {
    formularioNewsletter.addEventListener("submit", (evento) => {
        evento.preventDefault(); 

        const emailIngresado = inputEmail.value.trim();

        if (emailIngresado === "") {
            mostrarAlertaVisual("❌ Por favor, ingresá un correo electrónico.");
            return;
        }

        if (listaCorreos.includes(emailIngresado)) {
            mostrarAlertaVisual("ℹ️ Este correo ya está suscrito.");
            inputEmail.value = ""; 
            return;
        }

        listaCorreos.push(emailIngresado);
        localStorage.setItem("suscriptoresNewsletter", JSON.stringify(listaCorreos));

        mostrarAlertaVisual("🎉 ¡Gracias por suscribirte a Fresh Drinks!");
        
        inputEmail.value = "";
    });
}