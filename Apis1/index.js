// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    const nosotrosBtn = document.getElementById('nosotrosBtn');
    const serviciosBtn = document.getElementById('serviciosBtn');
    const academicoBtn = document.getElementById('academicoBtn');
    const notasBtn = document.getElementById('notasBtn'); // Agregamos el botón de Notas
    const hexContainerNosotros = document.getElementById('hexContainerNosotros');
    const hexContainerServicios = document.getElementById('hexContainerServicios');
    const hexContainerAcademico = document.getElementById('hexContainerAcademico');

    // Función para cerrar todos los menús
    function closeAllMenus() {
        hexContainerNosotros.style.display = 'none';
        hexContainerServicios.style.display = 'none';
        hexContainerAcademico.style.display = 'none';
    }

    // Control para el botón Nosotros
    nosotrosBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (hexContainerNosotros.style.display === 'block') {
            closeAllMenus();
        } else {
            closeAllMenus();
            hexContainerNosotros.style.display = 'block';
        }
    });

    // Control para el botón Servicios
    serviciosBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (hexContainerServicios.style.display === 'block') {
            closeAllMenus();
        } else {
            closeAllMenus();
            hexContainerServicios.style.display = 'block';
        }
    });

    // Control para el botón Académico
    academicoBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (hexContainerAcademico.style.display === 'block') {
            closeAllMenus();
        } else {
            closeAllMenus();
            hexContainerAcademico.style.display = 'block';
        }
    });

    // Control para el botón Notas (navegación a la otra página)
    if (notasBtn) {
        notasBtn.addEventListener('click', function() {
            window.location.href = 'ruta/al/Notas.html'; // ¡Asegúrate de que la ruta sea correcta!
        });
    }

    // Cerrar todos los menús al hacer click fuera
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.menu-item') && !e.target.closest('.hexagon-container')) {
            closeAllMenus();
        }
    });

    // Ajustar para móviles al cargar y al redimensionar
    function adjustForMobile() {
        if (window.innerWidth <= 768) {
            // Centrar los contenedores en móviles
            hexContainerNosotros.style.left = '50%';
            hexContainerNosotros.style.transform = 'translate(-50%, -50%)';

            hexContainerServicios.style.left = '50%';
            hexContainerServicios.style.transform = 'translate(-50%, 30%)';

            hexContainerAcademico.style.left = '50%';
            hexContainerAcademico.style.transform = 'translate(30%, -50%)';
        } else {
            // Restaurar posiciones originales en desktop
            hexContainerNosotros.style.left = '150px';
            hexContainerNosotros.style.transform = 'translateY(-50%)';

            hexContainerServicios.style.left = '150px';
            hexContainerServicios.style.transform = 'translateY(70%)';

            hexContainerAcademico.style.left = '280px';
            hexContainerAcademico.style.transform = 'translateY(-50%)';
        }
    }

    // Ajustar al cargar y al redimensionar
    window.addEventListener('load', adjustForMobile);
    window.addEventListener('resize', adjustForMobile);
});