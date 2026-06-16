document.addEventListener('DOMContentLoaded', function() {
    
    const formLoginEl = document.getElementById("formLogin");
    // Capturamos el contenedor donde irán las alertas
    const alertContainer = document.getElementById("alertContainer");

    // alertas de Bootstrap dinámica
    function mostrarAlerta(mensaje, tipo) {
        // 'tipo' será 'success' o 'danger'
        alertContainer.innerHTML = `
            <div class="alert alert-${tipo}" role="alert">
                ${mensaje}
            </div>
        `;
    }

    function validarCredenciales(email, password){
        // CREDENCIALES SIMULADAS
        let emailDB = "usuario@gmail.com";
        let passwordDB = "123456";

        if(email === emailDB && password === passwordDB){
            
            // ÉXITO: alerta verde
            mostrarAlerta("¡Credenciales correctas! Redirigiendo a banca en línea...", "success");
            
            // Retrasamos la redirección 1.5 segundos (1500 ms) para que se alcance a leer
            setTimeout(() => {
                location.href = "./menu.html"; 
            }, 1500);
            
        } else {
            // ERROR: rojo
            mostrarAlerta("Credenciales incorrectas, vuelva a intentar.", "danger");
        }
    }

    if (formLoginEl) {
        formLoginEl.addEventListener("submit", function(event){
            event.preventDefault();

            let email = document.getElementById("email").value;
            let password = document.getElementById("password").value;

            validarCredenciales(email, password);
        });
    }

});