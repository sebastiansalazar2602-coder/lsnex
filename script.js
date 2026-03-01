// ===============================
// ENVÍO A WHATSAPP
// ===============================
document.getElementById("pedidoForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let telefono = document.getElementById("telefono").value;
    let direccion = document.getElementById("direccion").value;
    let barrio = document.getElementById("barrio").value;
    let tipo = document.getElementById("tipo").value;
    let pago = document.getElementById("pago").value;
    let valor = document.getElementById("valor").value;
    let observaciones = document.getElementById("observaciones").value;

    let mensaje = `📦 *NUEVO PEDIDO - LS NEXGO * %0A%0A
👤 Cliente: ${nombre} %0A
📱 Teléfono: ${telefono} %0A
📍 Dirección: ${direccion} %0A
🏘 Barrio: ${barrio} %0A
📦 Tipo: ${tipo} %0A
💰 Pago: ${pago} %0A
💵 Valor: ${valor} %0A
📝 Observaciones: ${observaciones}`;

    let numero = "573219430790";

    window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank");
});

// ===============================
// CALIFICACIONES
// ===============================
let calificaciones = JSON.parse(localStorage.getItem("calificaciones")) || [];

document.getElementById("calificacionForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombreCliente").value;
    let estrellas = parseInt(document.getElementById("estrellas").value);
    let comentario = document.getElementById("comentario").value;

    calificaciones.push({ nombre, estrellas, comentario });
    localStorage.setItem("calificaciones", JSON.stringify(calificaciones));

    mostrarCalificaciones();
    calcularPromedio();

    document.getElementById("calificacionForm").reset();
});

function mostrarCalificaciones() {
    let lista = document.getElementById("listaCalificaciones");
    lista.innerHTML = "";

    calificaciones.slice().reverse().forEach((c, index) => {
        let realIndex = calificaciones.length - 1 - index;
        lista.innerHTML += `
            <div class="card-calificacion" ondblclick="borrarOpinion(${realIndex})">
                <h4>${c.nombre}</h4>
                <p>⭐ ${c.estrellas}</p>
                <p>${c.comentario}</p>
            </div>
        `;
    });
}

function calcularPromedio() {
    if (calificaciones.length === 0) {
        document.getElementById("promedioTexto").innerText = "⭐ 0.0 / 5 (0 opiniones)";
        return;
    }

    let total = calificaciones.reduce((sum, c) => sum + c.estrellas, 0);
    let promedio = total / calificaciones.length;
    document.getElementById("promedioTexto").innerText = `⭐ ${promedio.toFixed(1)} / 5 (${calificaciones.length} opiniones)`;
}

function borrarOpinion(index) {
    let clave = prompt("Ingrese clave de administrador");
    if (clave === "1234") { // CAMBIA ESTA CLAVE
        calificaciones.splice(index,1);
        localStorage.setItem("calificaciones", JSON.stringify(calificaciones));
        mostrarCalificaciones();
        calcularPromedio();
    } else {
        alert("Clave incorrecta");
    }
}

mostrarCalificaciones();
calcularPromedio();
// Ocultar splash screen después de 2 segundos
window.addEventListener("load", function() {
    setTimeout(function() {
        const splash = document.getElementById("splash");
        splash.style.opacity = 0;
        splash.style.transition = "opacity 0.5s ease";
        setTimeout(() => splash.style.display = "none", 500);
    }, 2000); // 2 segundos de animación
});