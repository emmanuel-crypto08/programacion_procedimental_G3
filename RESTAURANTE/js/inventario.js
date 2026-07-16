function procesarRegistro() {
    let añadir_registro = document.getElementById("añadir_registro").value;
    let fecha = document.getElementById("fecha").value;
    let concepto = document.getElementById("concepto").value;
    let egreso = document.getElementById("egreso").value;
    let ingreso = document.getElementById("ingreso").value; 
    let neto = document.getElementById("valor_total").value;
    let valor = document.getElementById("valor").value;

    let errores = [];

    if (fecha.trim() === "") {
        errores.push("El campo Fecha es obligatorio.");
        Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Your work has been saved",
        showConfirmButton: false,
        timer: 1500
     });
        return;
    }

    if (concepto.trim() === "") {
        errores.push("El campo Concepto es obligatorio.");
        return;
    } else if (concepto.trim().length < 3) {
        errores.push("El concepto debe tener al menos 3 caracteres.");
        return;
    }

    if (valor.trim() === "") {
        errores.push("El campo Valor es obligatorio.");
        return;
    } else {
        let valorNumerico = parseFloat(valor);
        if (isNaN(valorNumerico) || valorNumerico <= 0) {
            errores.push("El valor debe ser un número mayor a 0.");
            return;
        }
    }

    if (errores.length > 0) {
        alert("🚨 Se encontraron los siguientes errores:\n\n- " + errores.join("\n- "));
        return;
    }

    alert("✅ Registro validado con éxito.");
}