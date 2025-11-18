/* Precios */
const precios = {
    "VIP": 50,
    "Butaca": 30,
    "General": 15
};

/* Acumuladores */
let resumen = {
    VIP: { cantidad: 0, total: 0 },
    Butaca: { cantidad: 0, total: 0 },
    General: { cantidad: 0, total: 0 }
};

/* Elementos del DOM */
const cliente = document.getElementById("cliente");
const categoria = document.getElementById("categoria");
const cantidad = document.getElementById("cantidad");
const mensaje = document.getElementById("mensaje");

document.getElementById("btnRegistrar").addEventListener("click", registrarVenta);

function registrarVenta() {

    // Validaciones
    if (cliente.value.trim() === "") {
        mostrarMensaje("Debe ingresar el nombre del cliente", "red");
        return;
    }

    if (categoria.value === "") {
        mostrarMensaje("Seleccione una categoría", "red");
        return;
    }

    if (cantidad.value <= 0) {
        mostrarMensaje("Ingrese una cantidad válida", "red");
        return;
    }

    let cant = parseInt(cantidad.value);
    let precio = precios[categoria.value];
    let total = cant * precio;

    // Actualizar resumen
    resumen[categoria.value].cantidad += cant;
    resumen[categoria.value].total += total;

    actualizarPantalla();

    mostrarMensaje("Venta registrada exitosamente ✔", "green");

    // limpiar inputs
    cliente.value = "";
    categoria.value = "";
    cantidad.value = "";
}

function actualizarPantalla() {
    document.getElementById("vipCantidad").textContent = resumen.VIP.cantidad;
    document.getElementById("vipTotal").textContent = resumen.VIP.total.toFixed(2);

    document.getElementById("butCantidad").textContent = resumen.Butaca.cantidad;
    document.getElementById("butTotal").textContent = resumen.Butaca.total.toFixed(2);

    document.getElementById("genCantidad").textContent = resumen.General.cantidad;
    document.getElementById("genTotal").textContent = resumen.General.total.toFixed(2);

    let totalGeneral = 
        resumen.VIP.total + resumen.Butaca.total + resumen.General.total;

    document.getElementById("totalGeneral").textContent = totalGeneral.toFixed(2);
}

function mostrarMensaje(texto, color) {
    mensaje.textContent = texto;
    mensaje.style.color = color;
}
