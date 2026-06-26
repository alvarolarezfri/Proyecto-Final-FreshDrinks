
let carrito = JSON.parse(localStorage.getItem("carritoGuardado")) || [];

const contenedorCarrito = document.querySelector(".contenedor-carrito");
const totalElemento = document.querySelector("#total-carrito");

function mostrarCarrito() {
    if (!contenedorCarrito) return;
    contenedorCarrito.innerHTML = "";

    if (carrito.length === 0) {
        contenedorCarrito.innerHTML = `<p style="text-align:center; font-size: 18px; margin: 40px 0; color: gray;">El carrito está vacío. ¡Volvé a la tienda a elegir tus bebidas!</p>`;
        if (totalElemento) totalElemento.innerText = "$0";
        return;
    }

    carrito.forEach((producto, indice) => {
        const fila = document.createElement("div");
        fila.classList.add("item-carrito"); 

        fila.innerHTML = `
            <div class="img-carrito-contenedor">
                <img src="../${producto.img}" alt="${producto.nombre}">
            </div>
            <div class="info-item-carrito">
                <h4>${producto.nombre}</h4>
                <p>${producto.detalle}</p>
            </div>
            <span class="precio-item-carrito">$${producto.precio}</span>
            <button class="btn-eliminar-carrito" data-indice="${indice}">🗑️</button>
        `;

        contenedorCarrito.appendChild(fila);
    });

    actualizarTotal();
    escucharBotonesEliminar();
}

// 3. Calcular el total
function actualizarTotal() {
    if (!totalElemento) return;
    const total = carrito.reduce((sum, prod) => sum + prod.precio, 0);
    totalElemento.innerText = `$${total}`;
}

function escucharBotonesEliminar() {
    const botones = document.querySelectorAll(".btn-eliminar-carrito");
    botones.forEach(boton => {
        boton.addEventListener("click", (e) => {
            const botonReal = e.target.closest(".btn-eliminar-carrito");
            const indice = parseInt(botonReal.getAttribute("data-indice"));
            eliminarDelCarrito(indice);
        });
    });
}

function eliminarDelCarrito(indice) {
    carrito.splice(indice, 1); 
    localStorage.setItem("carritoGuardado", JSON.stringify(carrito)); 
    mostrarCarrito(); 
}

mostrarCarrito();