const API_BASE_URL = "http://localhost:8080";

const productoSelect = document.getElementById("productoSelect");
const compararBtn = document.getElementById("compararBtn");
const mensajeDiv = document.getElementById("mensaje");

const resultadoDiv = document.getElementById("resultado");
const mejorMayoristaSpan = document.getElementById("mejorMayorista");
const mejorPrecioSpan = document.getElementById("mejorPrecio");
const tablaBody = document.getElementById("tablaComparacion");

document.addEventListener("DOMContentLoaded", cargarProductos);

// ------------------ CARGAR PRODUCTOS ------------------
function cargarProductos() {
    fetch(`${API_BASE_URL}/productos`)
        .then(res => res.json())
        .then(data => {
            data.forEach(p => {
                productoSelect.innerHTML += `
                    <option value="${p.id}">${p.nombre}</option>
                `;
            });
        })
        .catch(() => mostrarMensaje("Error cargando productos", "danger"));
}

// ------------------ COMPARAR ------------------
compararBtn.addEventListener("click", () => {

    const productoId = productoSelect.value;

    if (!productoId) {
        mostrarMensaje("Seleccione un producto", "warning");
        return;
    }

    fetch(`${API_BASE_URL}/precios/producto/${productoId}`)
        .then(res => res.json())
        .then(data => mostrarResultado(data))
        .catch(() => mostrarMensaje("No hay precios cargados para este producto", "danger"));
});

// ------------------ MOSTRAR RESULTADO ------------------
function mostrarResultado(precios) {

    if (precios.length === 0) {
        mostrarMensaje("No hay precios cargados", "warning");
        return;
    }

    // ordenar por precio
    precios.sort((a, b) => a.precio - b.precio);

    const mejor = precios[0];

    mejorMayoristaSpan.textContent = mejor.mayorista.nombre;
    mejorPrecioSpan.textContent = mejor.precio;

    tablaBody.innerHTML = "";
    precios.forEach(p => {
        tablaBody.innerHTML += `
            <tr ${p.id === mejor.id ? 'class="table-success"' : ''}>
                <td>${p.mayorista.nombre}</td>
                <td>$${p.precio}</td>
            </tr>
        `;
    });

    mensajeDiv.innerHTML = "";
    resultadoDiv.classList.remove("d-none");
}

// ------------------ MENSAJES ------------------
function mostrarMensaje(texto, tipo) {
    mensajeDiv.innerHTML = `
        <div class="alert alert-${tipo}">
            ${texto}
        </div>
    `;
    resultadoDiv.classList.add("d-none");
}
