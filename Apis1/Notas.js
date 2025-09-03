// Acción del botón "Volver"
document.addEventListener('DOMContentLoaded', function() {
    const btnVolver = document.getElementById('btn-volver');

    if (btnVolver) {
        btnVolver.addEventListener('click', function() {
            window.history.back();
        });
    }
});
