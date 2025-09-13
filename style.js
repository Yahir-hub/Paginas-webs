console.log("JS cargado correctamente");

document.getElementById("btnMultiplicar").addEventListener("click", function() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    // Convertimos a número
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);

    // Verificamos que sean números válidos
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("resultado").textContent = "Por favor, ingresa dos números válidos.";
        return;
    }

    // Multiplicamos
    let multiplicacion = num1 * num2;

    // Mostramos resultado
    document.getElementById("resultado").textContent = "Resultado: " + multiplicacion;
});
