const API_BASE_URL = "http://localhost:8080";

// Inputs
const nombreInput = document.getElementById("nombreInput");
const categoriaInput = document.getElementById("categoriaInput");
const guardarBtn = document.getElementById("guardarProductoBtn");

// UI
const mensajeDiv = document.getElementById("mensaje");
const tableBody = document.getElementById("productosTableBody");

// Al cargar la página
document.addEventListener("DOMContentLoaded", cargarProductos);

// ------------------ CARGAR PRODUCTOS ------------------
function cargarProductos() {
    fetch(`${API_BASE_URL}/productos`)
        .then(res => res.json())
        .then(data => {
            tableBody.innerHTML = "";
            data.forEach(p => {
                tableBody.innerHTML += `
                    <tr>
                        <td>${p.nombre}</td>
                        <td>${p.categoria}</td>
                    </tr>
                `;
            });
        })
        .catch(() => mostrarMensaje("Error cargando productos", "danger"));
}

// ------------------ GUARDAR PRODUCTO ------------------
guardarBtn.addEventListener("click", () => {

    const nombre = nombreInput.value.trim();
    const categoria = categoriaInput.value.trim();

    if (!nombre || !categoria) {
        mostrarMensaje("Completá nombre y categoría", "warning");
        return;
    }

    const producto = {
        nombre,
        categoria
    };

    fetch(`${API_BASE_URL}/productos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(producto)
    })
        .then(res => {
            if (!res.ok) throw new Error();
            return res.json();
        })
        .then(() => {
            mostrarMensaje("Producto creado correctamente", "success");
            nombreInput.value = "";
            categoriaInput.value = "";
            cargarProductos();
        })
        .catch(() => mostrarMensaje("No se pudo crear el producto", "danger"));
});

// ------------------ MENSAJES ------------------
function mostrarMensaje(texto, tipo) {
    mensajeDiv.innerHTML = `
        <div class="alert alert-${tipo}">
            ${texto}
        </div>
    `;
}
