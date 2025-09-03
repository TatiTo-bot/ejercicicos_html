 let currentSlide = 0;
        const totalSlides = 130;
        let slides = [];

        // Generar las imágenes
        function generateImages() {
            const slider = document.getElementById('slider');
            slider.innerHTML = '';
            
            for (let i = 1; i <= totalSlides; i++) {
                let imageName;
                if (i === 104) {
                    // Saltar la imagen 104 que falta
                    continue;
                } else if (i > 104) {
                    imageName = `${i}.PNG`;
                } else {
                    imageName = `${i}.PNG`;
                }
                
                const imgElement = document.createElement('div');
                imgElement.className = 'slide';
                
                const img = document.createElement('img');
                img.src = `Fotos/${imageName}`;
                img.alt = `Imagen ${i}`;
                
                // Manejar errores de carga de imagen
                img.onerror = function() {
                    this.style.display = 'none';
                    const errorDiv = document.createElement('div');
                    errorDiv.className = 'error-placeholder';
                    errorDiv.innerHTML = `
                        <i class="fas fa-image"></i>
                        <div>Imagen ${imageName}</div>
                        <div style="font-size: 0.8em; margin-top: 5px; opacity: 0.8;">No se pudo cargar</div>
                    `;
                    imgElement.appendChild(errorDiv);
                };
                
                img.onload = function() {
                    console.log(`Imagen ${imageName} cargada correctamente`);
                };
                
                imgElement.appendChild(img);
                slider.appendChild(imgElement);
                slides.push(imgElement);
            }
        }

            // Mostrar solo algunos puntos para no sobrecargar la interfaz
            const maxDots = window.innerWidth > 768 ? 10 : 5;
            const step = Math.ceil(slides.length / maxDots);
            
            for (let i = 0; i < slides.length; i += step) {
                const dot = document.createElement('div');
                dot.className = 'pagination-dot';
                dot.onclick = () => goToSlide(i);
                pagination.appendChild(dot);
            }
            
            updatePagination();

        // Actualizar el slider
        function updateSlider() {
            const slider = document.getElementById('slider');
            const translateX = -currentSlide * 100;
            slider.style.transform = `translateX(${translateX}%)`;
            
            // Actualizar contador
            const slideCounter = document.getElementById('slideCounter');
            slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
            
            updatePagination();
        }

        // Actualizar paginación
        function updatePagination() {
            const dots = document.querySelectorAll('.pagination-dot');
            const maxDots = window.innerWidth > 768 ? 10 : 5;
            const step = Math.ceil(slides.length / maxDots);
            
            dots.forEach((dot, index) => {
                const slideIndex = index * step;
                if (Math.abs(currentSlide - slideIndex) <= step / 2) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        // Cambiar slide
        function changeSlide(direction) {
            currentSlide += direction;
            
            if (currentSlide >= slides.length) {
                currentSlide = 0;
            } else if (currentSlide < 0) {
                currentSlide = slides.length - 1;
            }
            
            updateSlider();
        }

        // Ir a slide específico
        function goToSlide(slideIndex) {
            currentSlide = slideIndex;
            if (currentSlide >= slides.length) {
                currentSlide = slides.length - 1;
            }
            updateSlider();
        }

        // Navegación con teclado
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                changeSlide(-1);
            } else if (e.key === 'ArrowRight') {
                changeSlide(1);
            }
        });

        // Inicializar
        document.addEventListener('DOMContentLoaded', function() {
            generateImages();
            generatePagination();
            updateSlider();
            
            console.log(`Carrusel inicializado con ${slides.length} imágenes`);
        });

        // Actualizar paginación cuando cambie el tamaño de ventana
        window.addEventListener('resize', function() {
            generatePagination();
        });