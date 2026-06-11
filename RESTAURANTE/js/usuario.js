 let nombre   = document.getElementById("nombre").value;
 let apellido       = document.getElementById("apellido").value;
 let documento         = document.getElementById("documento").value;
 let telefono       = document.getElementById("telefono").value;
 let email          = document.getElementById("email").value; 
 let genero     = document.getElementById("genero").value;
 let fechadenacimiento      = document.getElementById("fechadenacimiento").value;
 let mensaje      = document.getElementById("mensaje").value;


 function Nmbre() {
    if (nombre_US === "" || apellido_US === "" || fechaNacimiento === "" || tipoDocumento === "" || numeroDocumento === "" || telefono === "" || email === "" || contrasena === "") {
        console.log("Por favor, ingresa tu nombre.");
    }
    else {
        if(nombre_US !=/[a-zA-Z]+/){
            console.log("El nombre no puede contener números.");
        }
        else if(apellido_US !=/[a-zA-Z]+/){
            console.log("El apellido no puede contener números.");
        }
        
        else if(tipoDocumento.length != 10 || tipoDocumento !=/[0-9]+/){
            console.log("El número de documento debe tener 10 dígitos.");
        }
        else if(numeroDocumento.length != 10 || numeroDocumento !=/[0-9]+/){
            console.log("El número de documento debe tener 10 dígitos.");
        }
        else if(telefono.length != 10 || telefono !=/[0-9]+/){
            console.log("El número de teléfono debe tener 10 dígitos.");
        }
        else if(!email.includes("@") || !email.includes(".")){
            console.log("El correo electrónico no es válido.");
        }
        else if(mensaje.length != 120 || mensaje !=/[a-zA-Z]+/){
            console.log("El mensaje debe tener 120 caracteres.");
        }
    }
}
