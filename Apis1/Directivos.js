document.addEventListener('DOMContentLoaded', function() {
    const btnVolver = document.querySelector('.btn-volver');

    if (btnVolver) {
        btnVolver.addEventListener('click', function() {
            window.history.back();
        });
    }
});