// ==================== INVENTARIO DE PRODUCTOS ==================== //
const inventarioBebidas = [
    {
        id: 1,
        nombre: "Coca Cola Clásica",
        detalle: "Lata 355ml",
        precio: 1200,
        img: "img/productos/coca.png"
    },
    {
        id: 2,
        nombre: "Powerade",
        detalle: "Frutos Cítricos 500ml",
        precio: 1500,
        img: "img/productos/powerade.png"
    },
    {
        id: 3,
        nombre: "Monster Energy",
        detalle: "Lata 473ml",
        precio: 2300,
        img: "img/productos/monster.png"
    },
    {
        id: 4,
        nombre: "Sprite",
        detalle: "Botella 500ml",
        precio: 1200,
        img: "img/productos/sprite.png"
    },
    {
        id: 5,
        nombre: "Cepita Naranja",
        detalle: "Botella 1.5L",
        precio: 2800,
        img: "img/productos/cepita.png"
    },
    {
        id: 6,
        nombre: "Agua Andes",
        detalle: "Sin gas 1.5L",
        precio: 1000,
        img: "img/productos/agua.png"
    }
];

// ==================== SELECCIÓN DE ELEMENTOS (DOM) ==================== //
const contenedorProductos = document.querySelector(".contenedor-productos");

// ==================== CARRITO DE COMPRAS ==================== //
let carrito = JSON.parse(localStorage.getItem("carritoGuardado")) || [];

// ==================== FUNCIONES ==================== //

// 1. Función para mostrar los productos en pantalla
function mostrarProductos() {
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

    // Activamos la escucha de los botones después de crearlos
    escucharBotones();
}

// 2. Función para escuchar el clic en los botones
function escucharBotones() {
    const botones = document.querySelectorAll(".btn-agregar");
    botones.forEach(boton => {
        boton.addEventListener("click", (evento) => {
            const idProducto = parseInt(evento.target.getAttribute("data-id"));
            agregarAlCarrito(idProducto);
        });
    });
}

// Función encargada de buscar el producto y meterlo en el carrito
function agregarAlCarrito(id) {
    const productoSeleccionado = inventarioBebidas.find(producto => producto.id === id);
    carrito.push(productoSeleccionado);
    console.log("¡Producto agregado al carrito!");
    console.log(carrito);
    localStorage.setItem("carritoGuardado", JSON.stringify(carrito));
}

// ==================== EJECUCIÓN INICIAL ==================== //
mostrarProductos();