// 1. La función de la alerta debe poder encontrar el contenedor por sí misma
function mostrarAlerta(mensaje, tipo) {
    const alertContainer = document.getElementById("alertContainer");
    
    if (alertContainer) {
        // comillas invertidas (``) para Bootstrap dinámico
        alertContainer.innerHTML = `
            <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
                <strong>Espere un momento:</strong> ${mensaje}
            </div>
        `;
    } else {
        console.error("No se encontró el elemento #alertContainer en el HTML");
    }
}

// Escuchador del menú
document.addEventListener('DOMContentLoaded', function() {
    const selector = document.getElementById('selectPagina');

    if (selector) {
        selector.addEventListener('change', function() {
            const paginaSeleccionada = this.value;

            if (paginaSeleccionada) {
                // Alerta en pantalla
                mostrarAlerta("Redirigiendo a la página seleccionada...", "success");

                // Parar el select para que no hagan doble clic
                selector.disabled = true;

                // Esperamos 2 segundos antes de irnos de la página
                setTimeout(function() {
                    window.location.href = paginaSeleccionada;
                }, 2000); // 2000 milisegundos = 2 segundos
            }
        });
    }
});

// Leer el saldo al cargar el menú principal
const displayBalance = document.getElementById('displayBalance');
if (displayBalance) {
    // Leemos el saldo, si no existe, mostramos 60000 por defecto
    let saldoGuardado = localStorage.getItem('wallet_saldo');
    
    if (!saldoGuardado) {
        saldoGuardado = 60000;
        // Lo guardamos para la primera vez
        localStorage.setItem('wallet_saldo', saldoGuardado);
    }
    
    // Formateado el número para que se vea como dinero (ej. 60.000)
    displayBalance.innerText = parseFloat(saldoGuardado).toLocaleString('es-CL');
}