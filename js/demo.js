// ================= CONFIGURACIÓN DEMO (LocalStorage) =================
const DB_KEYS = {
    PRODUCTOS: 'demo_productos',
    MAYORISTAS: 'demo_mayoristas',
    PRECIOS: 'demo_precios'
};

// Arrays locales para manejo en memoria
let PRODUCTOS_LOCAL = [];
let MAYORISTAS_LOCAL = [];
let PRECIOS_LOCAL = [];

// Helper para persistencia
const db = {
    get: (key) => JSON.parse(localStorage.getItem(key)) || [],
    save: (key, data) => localStorage.setItem(key, JSON.stringify(data))
};

// ================= SELECTORES DOM =================
const mensajeDiv = document.getElementById("mensaje");
const productosTableBody = document.getElementById("productosTableBody");
const mayoristasTableBody = document.getElementById("mayoristasTableBody");
const preciosTableBody = document.getElementById("preciosTableBody");

const productoSelect = document.getElementById("productoSelect");
const mayoristaSelect = document.getElementById("mayoristaSelect");
const productoCompararSelect = document.getElementById("productoCompararSelect");
const resultadoComparacionDiv = document.getElementById("resultadoComparacion");

// Modales
const modalEditarProducto = document.getElementById("modalEditarProducto") ? new bootstrap.Modal(document.getElementById("modalEditarProducto")) : null;
const modalEditarMayorista = document.getElementById("modalEditarMayorista") ? new bootstrap.Modal(document.getElementById("modalEditarMayorista")) : null;
const modalEditarPrecio = document.getElementById("modalEditarPrecio") ? new bootstrap.Modal(document.getElementById("modalEditarPrecio")) : null;

// ================= INIT =================
document.addEventListener("DOMContentLoaded", async () => {
    // Inicializar datos si el almacenamiento está vacío
    if (db.get(DB_KEYS.PRODUCTOS).length === 0) {
        db.save(DB_KEYS.PRODUCTOS, [{ id: 1, nombre: "Yerba Mate 1kg", categoria: "Almacén" }]);
        db.save(DB_KEYS.MAYORISTAS, [{ id: 1, nombre: "Distribuidora Demo" }]);
        db.save(DB_KEYS.PRECIOS, [{ id: 1, productoId: 1, mayoristaId: 1, precio: 2500 }]);
    }

    if (document.getElementById("btnComparar")) {
        mostrarSeccion("comparador");
        agregarEventosNavegacion();
    }

    await refrescarTodo();
});

async function refrescarTodo() {
    await cargarProductos();
    await cargarMayoristas();
    await cargarPrecios();
}

// ================= LÓGICA DE PRODUCTOS =================
async function cargarProductos() {
    PRODUCTOS_LOCAL = db.get(DB_KEYS.PRODUCTOS);
    if (!productosTableBody) return;

    productosTableBody.innerHTML = "";
    if (productoSelect) productoSelect.innerHTML = "<option value=''>Seleccione producto</option>";
    if (productoCompararSelect) productoCompararSelect.innerHTML = "<option value=''>Seleccione producto</option>";

    PRODUCTOS_LOCAL.forEach(p => {
        productosTableBody.innerHTML += `
            <tr>
                <td>${p.nombre} (${p.categoria})</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="eliminarProducto(${p.id})">Eliminar</button>
                </td>
            </tr>`;
        if (productoSelect) productoSelect.innerHTML += `<option value="${p.id}">${p.nombre}</option>`;
        if (productoCompararSelect) productoCompararSelect.innerHTML += `<option value="${p.id}">${p.nombre}</option>`;
    });
}

document.getElementById("btnCrearProducto")?.addEventListener("click", () => {
    const nombre = document.getElementById("productoNombreInput").value.trim();
    const categoria = document.getElementById("productoCategoriaInput").value.trim();

    if (!nombre || !categoria) return mostrarMensaje("Completá los campos", "warning");

    const productos = db.get(DB_KEYS.PRODUCTOS);
    productos.push({ id: Date.now(), nombre, categoria });
    db.save(DB_KEYS.PRODUCTOS, productos);

    document.getElementById("productoNombreInput").value = "";
    document.getElementById("productoCategoriaInput").value = "";
    refrescarTodo();
    mostrarMensaje("Producto agregado a la demo", "success");
});

window.eliminarProducto = (id) => {
    let productos = db.get(DB_KEYS.PRODUCTOS);
    productos = productos.filter(p => p.id !== id);
    db.save(DB_KEYS.PRODUCTOS, productos);
    refrescarTodo();
};

// ================= LÓGICA DE MAYORISTAS =================
async function cargarMayoristas() {
    MAYORISTAS_LOCAL = db.get(DB_KEYS.MAYORISTAS);
    if (!mayoristasTableBody) return;

    mayoristasTableBody.innerHTML = "";
    if (mayoristaSelect) mayoristaSelect.innerHTML = "<option value=''>Seleccione mayorista</option>";

    MAYORISTAS_LOCAL.forEach(m => {
        mayoristasTableBody.innerHTML += `
            <tr>
                <td>${m.nombre}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="eliminarMayorista(${m.id})">Eliminar</button>
                </td>
            </tr>`;
        if (mayoristaSelect) mayoristaSelect.innerHTML += `<option value="${m.id}">${m.nombre}</option>`;
    });
}

document.getElementById("btnCrearMayorista")?.addEventListener("click", () => {
    const nombre = document.getElementById("mayoristaNombreInput").value.trim();
    if (!nombre) return mostrarMensaje("Nombre obligatorio", "warning");

    const mayoristas = db.get(DB_KEYS.MAYORISTAS);
    mayoristas.push({ id: Date.now(), nombre });
    db.save(DB_KEYS.MAYORISTAS, mayoristas);

    document.getElementById("mayoristaNombreInput").value = "";
    refrescarTodo();
    mostrarMensaje("Mayorista agregado", "success");
});

window.eliminarMayorista = (id) => {
    let mayoristas = db.get(DB_KEYS.MAYORISTAS);
    mayoristas = mayoristas.filter(m => m.id !== id);
    db.save(DB_KEYS.MAYORISTAS, mayoristas);
    refrescarTodo();
};

// ================= LÓGICA DE PRECIOS =================
async function cargarPrecios() {
    PRECIOS_LOCAL = db.get(DB_KEYS.PRECIOS);
    if (!preciosTableBody) return;

    preciosTableBody.innerHTML = "";
    PRECIOS_LOCAL.forEach(p => {
        const prod = PRODUCTOS_LOCAL.find(pr => pr.id == p.productoId);
        const may = MAYORISTAS_LOCAL.find(m => m.id == p.mayoristaId);

        preciosTableBody.innerHTML += `
            <tr>
                <td>${prod ? prod.nombre : 'S/N'}</td>
                <td>${may ? may.nombre : 'S/N'}</td>
                <td>$${p.precio}</td>
                <td><button class="btn btn-sm btn-danger" onclick="eliminarPrecio(${p.id})">Eliminar</button></td>
            </tr>`;
    });
}

document.getElementById("guardarPrecioBtn")?.addEventListener("click", () => {
    const pId = productoSelect.value;
    const mId = mayoristaSelect.value;
    const precio = parseFloat(document.getElementById("precioInput").value);

    if (!pId || !mId || isNaN(precio)) return mostrarMensaje("Datos inválidos", "warning");

    const precios = db.get(DB_KEYS.PRECIOS);
    precios.push({ id: Date.now(), productoId: pId, mayoristaId: mId, precio });
    db.save(DB_KEYS.PRECIOS, precios);

    document.getElementById("precioInput").value = "";
    refrescarTodo();
    mostrarMensaje("Precio guardado", "success");
});

window.eliminarPrecio = (id) => {
    let precios = db.get(DB_KEYS.PRECIOS);
    precios = precios.filter(p => p.id !== id);
    db.save(DB_KEYS.PRECIOS, precios);
    refrescarTodo();
};

// ================= COMPARADOR =================
document.getElementById("verPreciosBtn")?.addEventListener("click", () => {
    const pId = productoCompararSelect.value;
    if (!pId) return mostrarMensaje("Seleccione un producto", "warning");

    const preciosRelacionados = PRECIOS_LOCAL.filter(p => p.productoId == pId);

    if (preciosRelacionados.length === 0) {
        resultadoComparacionDiv.innerHTML = "<p class='text-muted'>No hay precios para este producto.</p>";
        return;
    }

    preciosRelacionados.sort((a, b) => a.precio - b.precio);
    const minPrecio = preciosRelacionados[0].precio;

    let html = `<table class="table"><thead><tr><th>Mayorista</th><th>Precio</th></tr></thead><tbody>`;
    preciosRelacionados.forEach(p => {
        const may = MAYORISTAS_LOCAL.find(m => m.id == p.mayoristaId);
        const esMasBarato = p.precio === minPrecio;
        html += `
            <tr class="${esMasBarato ? 'table-success fw-bold' : ''}">
                <td>${may ? may.nombre : 'Desconocido'} ${esMasBarato ? '⭐' : ''}</td>
                <td>$${p.precio}</td>
            </tr>`;
    });
    html += `</tbody></table>`;
    resultadoComparacionDiv.innerHTML = html;
});

// ================= NAVEGACIÓN Y UTILS =================
function mostrarSeccion(id) {
    document.querySelectorAll(".seccion").forEach(s => s.classList.add("d-none"));
    document.getElementById(id)?.classList.remove("d-none");
}

function agregarEventosNavegacion() {
    document.getElementById("btnComparar")?.addEventListener("click", () => mostrarSeccion("comparador"));
    document.getElementById("btnProductos")?.addEventListener("click", () => mostrarSeccion("productos"));
    document.getElementById("btnMayoristas")?.addEventListener("click", () => mostrarSeccion("mayoristas"));
    document.getElementById("btnPrecios")?.addEventListener("click", () => mostrarSeccion("precios"));
}

function mostrarMensaje(texto, tipo = "info") {
    if (!mensajeDiv) return;
    mensajeDiv.innerHTML = `<div class="alert alert-${tipo} mt-2">${texto}</div>`;
    setTimeout(() => { mensajeDiv.innerHTML = ""; }, 3000);
}