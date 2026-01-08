const API_BASE_URL = "http://localhost:8080";

// Inputs
const nombreInput = document.getElementById("nombreInput");
const descripcionInput = document.getElementById("descripcionInput");
const guardarBtn = document.getElementById("guardarMayoristaBtn");

// UI
const mensajeDiv = document.getElementById("mensaje");
const tableBody = document.getElementById("mayoristasTableBody");

// Al cargar la página
document.addEventListener("DOMContentLoaded", cargarMayoristas);

// ------------------ CARGAR MAYORISTAS ------------------
function cargarMayoristas() {
    fetch(`${API_BASE_URL}/mayoristas`)
        .then(res => res.json())
        .then(data => {
            tableBody.innerHTML = "";
            data.forEach(m => {
                tableBody.innerHTML += `
                    <tr>
                        <td>${m.nombre}</td>
                        <td>${m.descripcion || "-"}</td>
                    </tr>
                `;
            });
        })
        .catch(() => mostrarMensaje("Error cargando mayoristas", "danger"));
}

// ------------------ GUARDAR MAYORISTA ------------------
guardarBtn.addEventListener("click", () => {

    const nombre = nombreInput.value.trim();
    const descripcion = descripcionInput.value.trim();

    if (!nombre) {
        mostrarMensaje("El nombre es obligatorio", "warning");
        return;
    }

    const mayorista = {
        nombre,
        descripcion
    };

    fetch(`${API_BASE_URL}/mayoristas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mayorista)
    })
        .then(res => {
            if (!res.ok) throw new Error();
            return res.json();
        })
        .then(() => {
            mostrarMensaje("Mayorista creado correctamente", "success");
            nombreInput.value = "";
            descripcionInput.value = "";
            cargarMayoristas();
        })
        .catch(() => mostrarMensaje("No se pudo crear el mayorista", "danger"));
});

// ------------------ MENSAJES ------------------
function mostrarMensaje(texto, tipo) {
    mensajeDiv.innerHTML = `
        <div class="alert alert-${tipo}">
            ${texto}
        </div>
    `;
}
