// Esperamos a que todo el HTML esté cargado antes de buscar el formulario
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formularioUsuario");

    if (!formulario) {
        console.error("No se encontró el formulario con el id 'formularioUsuario'. Verifica tu HTML.");
        return;
    }

    formulario.addEventListener("submit", function(event) {
        // 1. DETENER LA RECARGA DE INMEDIATO
        event.preventDefault(); 
        
        console.log("¡Formulario enviado! Validando..."); // Esto te ayudará a ver si el script responde

        // 2. Obtener los elementos de forma segura
        const nombreInput = document.getElementById("nombre");
        const apellidoInput = document.getElementById("apellido");
        const tipoDocumentoInput = document.getElementById("tipoDocumento");
        const documentoInput = document.getElementById("documento");
        const telefonoInput = document.getElementById("telefono");
        const emailInput = document.getElementById("email"); 
        const generoInput = document.getElementById("genero");
        const fechadenacimientoInput = document.getElementById("fechadenacimiento");
        const mensajeInput = document.getElementById("mensaje");

        // Verificación rápida para evitar errores de "cannot read properties of null (reading 'value')"
        if (!nombreInput || !apellidoInput || !documentoInput || !telefonoInput || !emailInput) {
            alert("Error interno: Uno o más IDs de los inputs no coinciden en el HTML. Revisa la consola.");
            console.error("Asegúrate de que todos los inputs tengan sus respectivos IDs agregados en el HTML.");
            return;
        }

        // 3. Extraer los valores limpios
        let nombre = nombreInput.value.trim();
        let apellido = apellidoInput.value.trim();
        let tipoDocumento = tipoDocumentoInput.value.trim();
        let documento = documentoInput.value.trim();
        let telefono = telefonoInput.value.trim();
        let email = emailInput.value.trim(); 
        let genero = generoInput.value.trim();
        let fechadenacimiento = fechadenacimientoInput.value.trim();
        let mensaje = mensajeInput.value.trim();

        // 4. Validar campos vacíos
        if (
            nombre === "" || 
            apellido === "" || 
            tipoDocumento === "" ||
            documento === "" || 
            telefono === "" || 
            email === "" || 
            genero === "" || 
            fechadenacimiento === "" || 
            mensaje === ""
        ) {
            alert("🚨 Error: Todos los campos del formulario son obligatorios y deben ser completados.");
            return; 
        }

        // 5. Validaciones de formato
        let soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$/;
        let soloNumeros = /^[0-9]+$/;

        if (!soloLetras.test(nombre)) {
            alert("El nombre no puede contener números ni caracteres especiales.");
            return;
        }
        if (!soloLetras.test(apellido)) {
            alert("El apellido no puede contener números ni caracteres especiales.");
            return;
        }
        if (documento.length !== 10 || !soloNumeros.test(documento)) {
            alert("El número de documento debe tener exactamente 10 dígitos numéricos.");
            return;
        }
        if (telefono.length !== 10 || !soloNumeros.test(telefono)) {
            alert("El número de teléfono debe tener exactamente 10 dígitos numéricos.");
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            alert("El correo electrónico no es válido.");
            return;
        }

        // Si todo sale bien:
        alert("✅ ¡Datos guardados con éxito!");
    });
});