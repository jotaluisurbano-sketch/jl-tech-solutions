// Inicializar EmailJS
emailjs.init({
    publicKey: "UyoFk619_SG9OMfRc"
});

console.log("JL Tech Solutions iniciado correctamente 🚀");

// Botón contacto
const btnContacto = document.getElementById("btnContacto");

if (btnContacto) {
    btnContacto.addEventListener("click", () => {
        document.getElementById("contacto").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// Formulario
const formulario = document.getElementById("formulario");

if (formulario) {
    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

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
            alert("✅ Mensaje enviado correctamente.");
            formulario.reset();
        })
        .catch((error) => {
            console.log(error);
            alert("❌ Error al enviar el mensaje.");
        });

    });
}

// Animaciones al hacer scroll
const elementos = document.querySelectorAll(".fade-up");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

elementos.forEach((el) => {
    observer.observe(el);
});