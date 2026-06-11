function procesarFormulario() {
    let codigo = document.getElementById("codigo").value;
    let nombre = document.getElementById("nombre").value;
    let cantidad = document.getElementById("cantidad").value;
    let marca = document.getElementById("marca").value;
    let anadir_guardar = document.getElementById("añadir_guardar").value; 
    let eliminar_historial = document.getElementById("eliminar_historial").value;

    if (codigo.trim() === "") {
        alert("Error: El campo Código es obligatorio.");
        return;
    }

    if (!/^[a-zA-Z0-9]+$/.test(codigo)) {
        alert("Error: El código solo puede contener letras y números.");
        return;
    }

    if (nombre.trim() === "") {
        alert("Error: El campo Nombre es obligatorio.");
        return;
    }

    if (nombre.trim().length < 3) {
        alert("Error: El nombre del producto debe tener al menos 3 caracteres.");
        return;
    }

    if (cantidad.trim() === "") {
        alert("Error: El campo Cantidad es obligatorio.");
        return;
    }

    let cantidadNumerica = parseInt(cantidad, 10);
    if (isNaN(cantidadNumerica) || cantidadNumerica <= 0) {
        alert("Error: La cantidad debe ser un número entero mayor a 0.");
        return;
    }

    if (marca.trim() === "") {
        alert("Error: El campo Marca es obligatorio.");
        return;
    }

    alert("Producto validado con éxito.");
}