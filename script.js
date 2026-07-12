// ===============================
// INICIALIZAR EMAILJS
// ===============================
emailjs.init({
    publicKey: "UyoFk619_SG9OMfRc"
});

console.log("🚀 JL Tech Solutions cargado correctamente");

// ===============================
// BOTÓN CONTACTO
// ===============================
const btnContacto = document.getElementById("btnContacto");

if (btnContacto) {
    btnContacto.addEventListener("click", () => {
        const contacto = document.getElementById("contacto");

        if (contacto) {
            contacto.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

// ===============================
// FORMULARIO EMAILJS
// ===============================
const formulario = document.getElementById("formulario");

if (formulario) {

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        // Validación
        if (!nombre || !correo || !mensaje) {
            alert("⚠️ Completa todos los campos.");
            return;
        }

        // Cambiar texto del botón mientras envía
        const boton = formulario.querySelector("button");
        const textoOriginal = boton.innerText;

        boton.innerText = "Enviando...";
        boton.disabled = true;

        emailjs.send(
            "service_mxrnce5",
            "template_oafehec",
            {
                name: nombre,
                email: correo,
                message: mensaje
            }
        )
        .then(() => {

            alert("✅ Mensaje enviado correctamente. Te responderemos pronto.");

            formulario.reset();

            boton.innerText = textoOriginal;
            boton.disabled = false;

        })
        .catch((error) => {

            console.error(error);

            alert("❌ Ocurrió un error al enviar el mensaje.");

            boton.innerText = textoOriginal;
            boton.disabled = false;
        });

    });
}

// ===============================
// ANIMACIONES AL HACER SCROLL
// ===============================
const elementos = document.querySelectorAll(".fade-up");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {
    observer.observe(elemento);
});

// ===============================
// MENSAJE EN CONSOLA
// ===============================
console.log("✅ Animaciones activadas");
console.log("✅ Formulario activo");
console.log("✅ Sitio listo");
// ===============================
// COTIZADOR AUTOMÁTICO
// ===============================

const calcularBtn = document.getElementById("calcularBtn");

if (calcularBtn) {

    calcularBtn.addEventListener("click", () => {

        const precio = document.getElementById("servicioCotizar").value;
        const resultado = document.getElementById("resultadoCotizacion");

        if (precio == 0) {
            resultado.innerHTML = "Selecciona un servicio.";
            return;
        }

        resultado.innerHTML = `Precio estimado: <strong>S/${precio}</strong>`;
    });

}