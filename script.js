const formulario = document.getElementById("formulario");
const listaReportes = document.getElementById("listaReportes");

// Cargar reportes guardados
let reportes = JSON.parse(
    localStorage.getItem("ecoReportes")
) || [];

// Mostrar los reportes
function mostrarReportes() {

    listaReportes.innerHTML = "";

    if (reportes.length === 0) {
        listaReportes.innerHTML =
            "<p>Aún no hay reportes registrados.</p>";
        return;
    }

    reportes.forEach(function(reporte) {

        const tarjeta = document.createElement("div");
        tarjeta.className = "reporte";

        const titulo = document.createElement("h3");
        titulo.textContent = "🚨 " + reporte.zona;

        const lugar = document.createElement("p");
        lugar.textContent = "Ubicación: " + reporte.ubicacion;

        const descripcion = document.createElement("p");
        descripcion.textContent =
            "Descripción: " + reporte.descripcion;

        tarjeta.appendChild(titulo);
        tarjeta.appendChild(lugar);
        tarjeta.appendChild(descripcion);

        listaReportes.appendChild(tarjeta);
    });
}

// Registrar un nuevo reporte
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const zona = document.getElementById("zona").value;
    const ubicacion =
        document.getElementById("ubicacion").value.trim();
    const descripcion =
        document.getElementById("descripcion").value.trim();

    const nuevoReporte = {
        zona: zona,
        ubicacion: ubicacion,
        descripcion: descripcion
    };

    reportes.push(nuevoReporte);

    // Guardar en el navegador
    localStorage.setItem(
        "ecoReportes",
        JSON.stringify(reportes)
    );

    alert("¡Tu reporte se registró correctamente!");

    formulario.reset();

    mostrarReportes();
});

// Mostrar reportes al abrir la página
mostrarReportes();


// ==========================================
// MÓDULO DE INICIO DE SESIÓN
// ==========================================
const modalLogin = document.getElementById("modalLogin");
const btnAbrirLogin = document.getElementById("btnAbrirLogin");
const btnCerrarModal = document.getElementById("btnCerrarModal");
const btnCerrarSesion = document.getElementById("btnCerrarSesion");
const formLogin = document.getElementById("formLogin");
const usuarioActivo = document.getElementById("usuarioActivo");

// Abrir modal
btnAbrirLogin.addEventListener("click", function(event) {
    event.preventDefault();
    modalLogin.style.display = "flex";
});

// Cerrar modal con la X
btnCerrarModal.addEventListener("click", function() {
    modalLogin.style.display = "none";
});

// Cerrar modal al hacer clic fuera del cuadro
window.addEventListener("click", function(event) {
    if (event.target === modalLogin) {
        modalLogin.style.display = "none";
    }
});

// Actualizar barra de navegación según el estado de la sesión
function actualizarInterfazSesion() {
    const usuarioGuardado = localStorage.getItem("ecoUsuario");

    if (usuarioGuardado) {
        usuarioActivo.textContent = "👤 " + usuarioGuardado;
        usuarioActivo.style.display = "inline-block";
        btnAbrirLogin.style.display = "none";
        btnCerrarSesion.style.display = "inline-block";
    } else {
        usuarioActivo.style.display = "none";
        btnAbrirLogin.style.display = "inline-block";
        btnCerrarSesion.style.display = "none";
    }
}

// Procesar inicio de sesión
formLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (email && password) {
        localStorage.setItem("ecoUsuario", email);
        alert("¡Bienvenido a EcoAlerta, " + email + "!");
        formLogin.reset();
        modalLogin.style.display = "none";
        actualizarInterfazSesion();
    }
});

// Cerrar sesión
btnCerrarSesion.addEventListener("click", function(event) {
    event.preventDefault();
    localStorage.removeItem("ecoUsuario");
    alert("Has cerrado sesión.");
    actualizarInterfazSesion();
});

// Verificar sesión al cargar la página
actualizarInterfazSesion();


// ==========================================
// BOTÓN PARA RESETEAR LOS DATOS DE LA PÁGINA
// ==========================================
const btnResetear = document.getElementById("btnResetear");

btnResetear.addEventListener("click", function() {
    const confirmar = confirm(
        "¿Estás seguro de que deseas borrar todos los reportes y cerrar la sesión?"
    );

    if (confirmar) {
        localStorage.removeItem("ecoReportes");
        localStorage.removeItem("ecoUsuario");
        reportes = [];
        formulario.reset();
        mostrarReportes();
        actualizarInterfazSesion();
        alert("Todos los datos de la página han sido restablecidos.");
    }
});