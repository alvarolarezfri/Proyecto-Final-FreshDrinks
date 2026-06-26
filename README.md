# Fresh Drinks Store 🍹

---

## 1. Descripción del proyecto

Este proyecto consiste en una **Landing Page interactiva** enfocada en la promoción y simulación de venta de bebidas naturales y energéticas. Fue desarrollado como la entrega final para el trayecto de **Frontend JavaScript de Talento Tech (Buenos Aires)** para la **Comisión 26125**.

La aplicación cuenta con las siguientes características implementadas según los niveles requeridos:
* **Estructura y Estilos:** Diseño de Landing Page con navegación interna funcional hacia sus distintas secciones (`#productos`, `#resenias`, `#contacto`), estilos CSS propios, uso de Flexbox y diseño responsive con menú hamburguesa para dispositivos móviles.
* **Asincronismo:** Renderizado dinámico del catálogo de productos expuesto en la Landing Page, consumiendo un archivo de datos local (`productos.json`) mediante JavaScript asincrónico (`fetch` y `async/await`).
* **Persistencia y Feedback:** Gestión de un carrito de compras dinámico (agregar y eliminar elementos en tiempo real), almacenamiento persistente de datos mediante `localStorage` (para los productos seleccionados y los correos registrados) y notificaciones interactivas visuales (Toasts) personalizadas en CSS sin alertas nativas.

---

## 2. Tecnologías utilizadas

El desarrollo de la Landing Page se realizó utilizando tecnologías nativas estándar de la industria:

* **HTML5:** Estructuración semántica de las secciones de la página de aterrizaje y la vista del carrito.
* **CSS3:** Diseño visual propio, Box Model, Flexbox para la distribución adaptativa, efectos de interacción (`:hover`/`:active`) y animaciones personalizadas.
* **JavaScript (ES6+):** Manipulación dinámica del DOM, gestión de eventos del formulario y botones, persistencia en Web Storage (`localStorage`) y consumo asincrónico de datos locales.

---

## 3. Instrucciones para visualizar el proyecto

Para ejecutar y visualizar esta Landing Page en su entorno local, siga los pasos a continuación:

1. **Clonar el repositorio público de GitHub:**
   ```bash
   git clone *https://github.com/alvarolarezfri/Proyecto-Final-FreshDrinks.git*

2. Abrir el proyecto:
Abra la carpeta raíz utilizando un editor de código (como Visual Studio Code).

3. Iniciar con un Servidor Local:
Dado que el proyecto utiliza la API fetch para cargar el archivo productos.json de forma asincrónica, el navegador requiere que se ejecute bajo un protocolo de servidor para evitar restricciones de seguridad (CORS). Se recomienda utilizar la extensión Live Server de VS Code o similar para levantar el sitio de manera local.   