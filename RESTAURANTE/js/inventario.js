function procesarRegistro() {
    let añadir_registro = document.getElementById("añadir_registro").value;
    let fecha = document.getElementById("fecha").value;
    let concepto = document.getElementById("concepto").value;
    let egreso = document.getElementById("egreso").value;
    let ingreso = document.getElementById("ingreso").value; 
    let neto = document.getElementById("valor_total").value;
    let valor = document.getElementById("valor").value;

    if (fecha.trim() === "") {
        alert("Error: El campo Fecha es obligatorio.");
        return;
    }

    if (concepto.trim() === "") {
        alert("Error: El campo Concepto es obligatorio.");
        return;
    }

    if (concepto.trim().length < 3) {
        alert("Error: El concepto debe tener al menos 3 caracteres.");
        return;
    }

    if (valor.trim() === "") {
        alert("Error: El campo Valor es obligatorio.");
        return;
    }

    let valorNumerico = parseFloat(valor);
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
        alert("Error: El valor debe ser un número mayor a 0.");
        return;
    }

    alert("Registro validado con éxito.");
}