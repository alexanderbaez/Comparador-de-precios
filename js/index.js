// ================= CONFIG =================
const API_BASE_URL = "http://localhost:8080/api";

// Arrays locales
let PRODUCTOS_LOCAL = [];
let MAYORISTAS_LOCAL = [];
let PRECIOS_LOCAL = [];

// ------------------ DOM ------------------
const mensajeDiv = document.getElementById("mensaje");

const productoSelect = document.getElementById("productoSelect");
const mayoristaSelect = document.getElementById("mayoristaSelect");
const precioInput = document.getElementById("precioInput");
const guardarBtn = document.getElementById("guardarPrecioBtn");

const productosTableBody = document.getElementById("productosTableBody");
const mayoristasTableBody = document.getElementById("mayoristasTableBody");
const preciosTableBody = document.getElementById("preciosTableBody");

const productoCompararSelect = document.getElementById("productoCompararSelect");
const resultadoComparacionDiv = document.getElementById("resultadoComparacion");

// Buscador dinámico en comparador
const buscarProductoInput = document.createElement("input");
buscarProductoInput.className = "form-control mb-2";
buscarProductoInput.placeholder = "Buscar producto...";
document.getElementById("comparador").insertBefore(buscarProductoInput, productoCompararSelect);

// Modales
const modalEditarProducto = new bootstrap.Modal(document.getElementById("modalEditarProducto"));
const modalProductoNombreInput = document.getElementById("modalProductoNombreInput");
const modalProductoCategoriaInput = document.getElementById("modalProductoCategoriaInput");
const modalGuardarProductoBtn = document.getElementById("modalGuardarProductoBtn");

const modalEditarMayorista = new bootstrap.Modal(document.getElementById("modalEditarMayorista"));
const modalMayoristaNombreInput = document.getElementById("modalMayoristaNombreInput");
const modalGuardarMayoristaBtn = document.getElementById("modalGuardarMayoristaBtn");

const modalEditarPrecio = new bootstrap.Modal(document.getElementById("modalEditarPrecio"));
const modalProductoSelect = document.getElementById("modalProductoSelect");
const modalMayoristaSelect = document.getElementById("modalMayoristaSelect");
const modalPrecioInput = document.getElementById("modalPrecioInput");
const modalGuardarPrecioBtn = document.getElementById("modalGuardarPrecioBtn");

// Modal confirmar eliminar
const modalConfirmarEliminar = new bootstrap.Modal(document.getElementById("modalConfirmarEliminar"));
const mensajeEliminar = document.getElementById("mensajeEliminar");
const btnConfirmarEliminar = document.getElementById("btnConfirmarEliminar");
let eliminarCallback = null;

// ------------------ INIT ------------------
document.addEventListener("DOMContentLoaded", async () => {
    mostrarSeccion("comparador");
    agregarEventosNavegacion();
    await cargarProductos();
    await cargarMayoristas();
    await cargarPrecios();
});

// ------------------ NAVEGACIÓN ------------------
function mostrarSeccion(id) {
    document.querySelectorAll(".seccion").forEach(s => s.classList.add("d-none"));
    document.getElementById(id).classList.remove("d-none");
}

function agregarEventosNavegacion() {
    document.getElementById("btnComparar").addEventListener("click", () => mostrarSeccion("comparador"));
    document.getElementById("btnProductos").addEventListener("click", () => mostrarSeccion("productos"));
    document.getElementById("btnMayoristas").addEventListener("click", () => mostrarSeccion("mayoristas"));
    document.getElementById("btnPrecios").addEventListener("click", () => mostrarSeccion("precios"));
}

// ------------------ MENSAJES ------------------
function mostrarMensaje(texto, tipo="info") {
    mensajeDiv.innerHTML = `<div class="alert alert-${tipo} mt-2">${texto}</div>`;
    setTimeout(() => { mensajeDiv.innerHTML = ""; }, 3000);
}

// ================= FUNCIONES DE ELIMINAR =================
function confirmarEliminar(texto, callback) {
    mensajeEliminar.textContent = texto;
    eliminarCallback = callback;
    modalConfirmarEliminar.show();
}

btnConfirmarEliminar.onclick = async () => {
    if(eliminarCallback) await eliminarCallback();
    modalConfirmarEliminar.hide();
};

// ================= PRODUCTOS =================
async function cargarProductos() {
    try {
        const res = await fetch(`${API_BASE_URL}/productos`);
        PRODUCTOS_LOCAL = await res.json();

        productosTableBody.innerHTML = "";
        productoSelect.innerHTML = "<option value=''>Seleccione producto</option>";
        productoCompararSelect.innerHTML = "<option value=''>Seleccione producto</option>";

        PRODUCTOS_LOCAL.forEach(p => {
            productosTableBody.innerHTML += `
                <tr>
                    <td>${p.nombre} (${p.categoria})</td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="abrirModalEditarProducto(${p.id})">Editar</button>
                        <button class="btn btn-sm btn-danger" onclick="eliminarProducto(${p.id})">Eliminar</button>
                    </td>
                </tr>
            `;
            productoSelect.innerHTML += `<option value="${p.id}">${p.nombre}</option>`;
            productoCompararSelect.innerHTML += `<option value="${p.id}">${p.nombre}</option>`;
        });

        actualizarBuscadorComparador();
    } catch {
        mostrarMensaje("Error cargando productos", "danger");
    }
}

// Buscador dinámico de productos
function actualizarBuscadorComparador() {
    buscarProductoInput.addEventListener("input", () => {
        const filtro = buscarProductoInput.value.toLowerCase();
        productoCompararSelect.innerHTML = "";

        const filtrados = PRODUCTOS_LOCAL.filter(p => p.nombre.toLowerCase().includes(filtro));

        filtrados.forEach(p => {
            const option = document.createElement("option");
            option.value = p.id;
            option.textContent = p.nombre;
            productoCompararSelect.appendChild(option);
        });

        if(filtrados.length === 1) productoCompararSelect.value = filtrados[0].id;
    });
}

// Crear, editar y eliminar productos
document.getElementById("btnCrearProducto").addEventListener("click", async () => {
    const nombre = document.getElementById("productoNombreInput").value.trim();
    const categoria = document.getElementById("productoCategoriaInput").value.trim();
    if(!nombre || !categoria) return mostrarMensaje("Nombre y categoría obligatorios", "warning");

    try {
        const res = await fetch(`${API_BASE_URL}/productos`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, categoria })
        });
        if(!res.ok) throw new Error(await res.text());
        document.getElementById("productoNombreInput").value = "";
        document.getElementById("productoCategoriaInput").value = "";
        mostrarMensaje("Producto creado", "success");
        await cargarProductos();
    } catch {
        mostrarMensaje("No se pudo crear el producto", "danger");
    }
});

async function eliminarProducto(id) {
    confirmarEliminar("¿Desea eliminar este producto?", async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/productos/${id}`, { method: "DELETE", headers: { "Content-Type": "application/json" } });
            if(!res.ok) throw new Error(await res.text());
            mostrarMensaje("Producto eliminado", "success");
            await cargarProductos();
        } catch {
            mostrarMensaje("No se pudo eliminar el producto", "danger");
        }
    });
}

function abrirModalEditarProducto(id) {
    const producto = PRODUCTOS_LOCAL.find(p => p.id === id);
    modalProductoNombreInput.value = producto.nombre;
    modalProductoCategoriaInput.value = producto.categoria;

    modalGuardarProductoBtn.onclick = async () => {
        const nombre = modalProductoNombreInput.value.trim();
        const categoria = modalProductoCategoriaInput.value.trim();
        if(!nombre || !categoria) return mostrarMensaje("Nombre y categoría obligatorios", "warning");

        try {
            const res = await fetch(`${API_BASE_URL}/productos/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre, categoria })
            });
            if(!res.ok) throw new Error(await res.text());
            modalEditarProducto.hide();
            mostrarMensaje("Producto actualizado", "success");
            await cargarProductos();
        } catch {
            mostrarMensaje("No se pudo actualizar el producto", "danger");
        }
    };

    modalEditarProducto.show();
}

// ================= MAYORISTAS =================
async function cargarMayoristas() {
    try {
        const res = await fetch(`${API_BASE_URL}/mayoristas`);
        MAYORISTAS_LOCAL = await res.json();

        mayoristaSelect.innerHTML = "<option value=''>Seleccione mayorista</option>";
        mayoristasTableBody.innerHTML = "";

        MAYORISTAS_LOCAL.forEach(m => {
            mayoristaSelect.innerHTML += `<option value="${m.id}">${m.nombre}</option>`;
            mayoristasTableBody.innerHTML += `
                <tr>
                    <td>${m.nombre}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="abrirModalEditarMayorista(${m.id})">Editar</button>
                        <button class="btn btn-sm btn-danger" onclick="eliminarMayorista(${m.id})">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    } catch {
        mostrarMensaje("Error cargando mayoristas", "danger");
    }
}

document.getElementById("btnCrearMayorista").addEventListener("click", async () => {
    const nombre = document.getElementById("mayoristaNombreInput").value.trim();
    if(!nombre) return mostrarMensaje("Nombre obligatorio", "warning");

    try {
        const res = await fetch(`${API_BASE_URL}/mayoristas`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, descripcion: "Mayorista de prueba" })
        });
        if(!res.ok) throw new Error(await res.text());
        document.getElementById("mayoristaNombreInput").value = "";
        mostrarMensaje("Mayorista creado", "success");
        await cargarMayoristas();
    } catch {
        mostrarMensaje("No se pudo crear el mayorista", "danger");
    }
});

async function eliminarMayorista(id) {
    confirmarEliminar("¿Desea eliminar este mayorista?", async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/mayoristas/${id}`, { method: "DELETE", headers: { "Content-Type": "application/json" } });
            if(!res.ok) throw new Error(await res.text());
            mostrarMensaje("Mayorista eliminado", "success");
            await cargarMayoristas();
        } catch {
            mostrarMensaje("No se pudo eliminar el mayorista", "danger");
        }
    });
}

function abrirModalEditarMayorista(id) {
    const mayorista = MAYORISTAS_LOCAL.find(m => m.id === id);
    modalMayoristaNombreInput.value = mayorista.nombre;

    modalGuardarMayoristaBtn.onclick = async () => {
        const nombre = modalMayoristaNombreInput.value.trim();
        if(!nombre) return mostrarMensaje("Nombre obligatorio", "warning");

        try {
            const res = await fetch(`${API_BASE_URL}/mayoristas/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre, descripcion: mayorista.descripcion })
            });
            if(!res.ok) throw new Error(await res.text());
            modalEditarMayorista.hide();
            mostrarMensaje("Mayorista actualizado", "success");
            await cargarMayoristas();
        } catch {
            mostrarMensaje("No se pudo actualizar el mayorista", "danger");
        }
    };

    modalEditarMayorista.show();
}

// ================= PRECIOS =================
async function cargarPrecios() {
    try {
        const res = await fetch(`${API_BASE_URL}/precios`);
        PRECIOS_LOCAL = await res.json();

        preciosTableBody.innerHTML = "";
        PRECIOS_LOCAL.forEach(p => {
            preciosTableBody.innerHTML += `
                <tr>
                    <td>${p.productoNombre}</td>
                    <td>${p.mayoristaNombre}</td>
                    <td>$${p.precio}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="abrirModalEditarPrecio(${p.id})">Editar</button>
                        <button class="btn btn-sm btn-danger" onclick="eliminarPrecio(${p.id})">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    } catch {
        mostrarMensaje("Error cargando precios", "danger");
    }
}

guardarBtn.addEventListener("click", async () => {
    const productoId = productoSelect.value;
    const mayoristaId = mayoristaSelect.value;
    const precio = parseFloat(precioInput.value);

    if(!productoId || !mayoristaId || precio <= 0) return mostrarMensaje("Datos inválidos", "warning");

    try {
        const res = await fetch(`${API_BASE_URL}/precios?productoId=${productoId}&mayoristaId=${mayoristaId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ precio })
        });
        if(!res.ok) throw new Error(await res.text());
        precioInput.value = "";
        mostrarMensaje("Precio guardado", "success");
        await cargarPrecios();
    } catch {
        mostrarMensaje("No se pudo guardar el precio", "danger");
    }
});

async function eliminarPrecio(id) {
    confirmarEliminar("¿Desea eliminar este precio?", async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/precios/${id}`, { method: "DELETE", headers: { "Content-Type": "application/json" } });
            if(!res.ok) throw new Error(await res.text());
            mostrarMensaje("Precio eliminado", "success");
            await cargarPrecios();
        } catch {
            mostrarMensaje("No se pudo eliminar el precio", "danger");
        }
    });
}

function abrirModalEditarPrecio(id) {
    const precio = PRECIOS_LOCAL.find(p => p.id === id);

    modalProductoSelect.innerHTML = productoSelect.innerHTML;
    modalProductoSelect.value = precio.productoId;

    modalMayoristaSelect.innerHTML = mayoristaSelect.innerHTML;
    modalMayoristaSelect.value = precio.mayoristaId;

    modalPrecioInput.value = precio.precio;

    modalGuardarPrecioBtn.onclick = async () => {
        const productoId = modalProductoSelect.value;
        const mayoristaId = modalMayoristaSelect.value;
        const nuevoPrecio = parseFloat(modalPrecioInput.value);

        if(!productoId || !mayoristaId || nuevoPrecio <= 0) return mostrarMensaje("Datos inválidos", "warning");

        try {
            const res = await fetch(`${API_BASE_URL}/precios/${id}?productoId=${productoId}&mayoristaId=${mayoristaId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ precio: nuevoPrecio })
            });
            if(!res.ok) throw new Error(await res.text());
            modalEditarPrecio.hide();
            mostrarMensaje("Precio actualizado", "success");
            await cargarPrecios();
        } catch {
            mostrarMensaje("No se pudo actualizar el precio", "danger");
        }
    };

    modalEditarPrecio.show();
}

// ================= COMPARADOR =================
document.getElementById("verPreciosBtn").addEventListener("click", async () => {
    const productoId = productoCompararSelect.value;
    if(!productoId) return mostrarMensaje("Seleccione un producto para comparar", "warning");

    try {
        const res = await fetch(`${API_BASE_URL}/precios/producto/${productoId}`);
        if(!res.ok) throw new Error(await res.text());
        const precios = await res.json();

        if(precios.length === 0) {
            resultadoComparacionDiv.innerHTML = "<p>No hay precios para este producto</p>";
            return;
        }

        // Precio más barato
        const minPrecio = Math.min(...precios.map(p => p.precio));

        // Tabla comparadora
        let tablaHTML = `
            <table class="table table-striped">
                <thead>
                    <tr>
                        <th>Mayorista</th>
                        <th>Producto</th>
                        <th>Precio</th>
                    </tr>
                </thead>
                <tbody>
        `;

        precios.forEach(p => {
            const claseFila = p.precio === minPrecio ? "table-success fw-bold" : "";
            tablaHTML += `
                <tr class="${claseFila}">
                    <td>${p.mayoristaNombre}</td>
                    <td>${p.productoNombre}</td>
                    <td>$${p.precio}</td>
                </tr>
            `;
        });

        tablaHTML += `</tbody></table>`;
        resultadoComparacionDiv.innerHTML = tablaHTML;
    } catch {
        mostrarMensaje("Error cargando comparación", "danger");
    }
});
