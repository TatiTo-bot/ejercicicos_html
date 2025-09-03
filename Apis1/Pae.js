// Este script se asegura de que los gráficos se generen cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function () {
    // Gráfico de barras (Ejemplo)
    const ctxBar = document.getElementById('graficoBarras').getContext('2d');
    const graficoBarras = new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: ['Enero', 'Febrero', 'Marzo', 'Abril'],
            datasets: [{
                label: 'Cantidad de Raciones',
                data: [1200, 1500, 1800, 2000],
                backgroundColor: '#2a6fdb'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // Gráfico de líneas (Ejemplo)
    const ctxLine = document.getElementById('graficoLineas').getContext('2d');
    const graficoLineas = new Chart(ctxLine, {
        type: 'line',
        data: {
            labels: ['Enero', 'Febrero', 'Marzo', 'Abril'],
            datasets: [{
                label: 'Beneficiarios',
                data: [300, 400, 450, 500],
                fill: false,
                borderColor: '#d4af37',
                tension: 0.1
            }]
        },
        options: {
            responsive: true
        }
    });
});
