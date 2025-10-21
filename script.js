document.addEventListener('DOMContentLoaded', function() {
    // 1. Elementos del DOM
    // Seleccionamos los contenedores de los grupos de 3 (slide-group)
    const slideGroups = document.querySelectorAll('.slide-group');
    const musica = document.getElementById('musica-fondo');
    const toggleMusica = document.getElementById('toggle-musica');
    
    // 2. Variables de Control
    let currentGroupIndex = 0;
    let intervalTime = 7000; // Tiempo por defecto para grupos de fotos (7 segundos)
    let autoSlideInterval;

    // 3. Funciones Principales

    /**
     * Inicia o reinicia el ciclo de diapositivas (grupos).
     */
    function startAutoSlide() {
        clearInterval(autoSlideInterval); // Detiene cualquier ciclo previo
        autoSlideInterval = setInterval(nextSlide, intervalTime); // Inicia un nuevo ciclo
    }

    /**
     * Maneja el cambio al siguiente grupo de diapositivas.
     */
    function nextSlide() {
        // --- PROCESAR GRUPO SALIENTE ---
        const currentGroup = slideGroups[currentGroupIndex];
        currentGroup.classList.remove('active');

        // Pausar y reiniciar CUALQUIER video dentro del grupo saliente
        currentGroup.querySelectorAll('video').forEach(video => {
            video.pause();
            video.currentTime = 0; // Reinicia el video para la próxima vez
        });

        // --- CALCULAR Y PROCESAR SIGUIENTE GRUPO ---
        currentGroupIndex = (currentGroupIndex + 1) % slideGroups.length;
        const nextGroup = slideGroups[currentGroupIndex];

        nextGroup.classList.add('active');

        // Buscar videos en el nuevo grupo
        const videosInNextGroup = nextGroup.querySelectorAll('video');
        
        if (videosInNextGroup.length > 0) {
            let maxVideoDuration = 0;

            // Reproducir todos los videos simultáneamente en el grupo
            videosInNextGroup.forEach(video => {
                // El atributo 'muted' en el HTML es lo que silencia el video
                video.play().catch(e => console.error('Error al reproducir video:', e));

                // Obtener la duración del video (necesita cargarse primero)
                video.onloadedmetadata = function() {
                    const videoDuration = video.duration * 1000; // Duración en milisegundos
                    
                    // Encontrar la duración del video más largo en el grupo (el que dictará el tiempo de espera)
                    if (!isNaN(videoDuration) && videoDuration > maxVideoDuration) {
                        maxVideoDuration = videoDuration;
                        
                        // Actualizar el intervalo y reiniciar el ciclo
                        intervalTime = maxVideoDuration + 1500; // Duración + 1.5s para la transición
                        startAutoSlide(); 
                    }
                };
            });
            
        } else {
            // Si es un grupo de IMAGENES, vuelve al tiempo de transición por defecto
            intervalTime = 7000;
            startAutoSlide();
        }
    }
    
    // Iniciar el carrusel al cargar la página
    startAutoSlide(); 

    // 4. CONTROL DE LA MÚSICA

    // Intenta reproducir la música (puede ser bloqueado por el navegador)
    musica.play().catch(error => {
        console.log("Autoplay de música bloqueado. El usuario debe usar el botón.");
    });

    // Controlador del botón de música
    toggleMusica.addEventListener('click', function() {
        if (musica.paused) {
            musica.play();
            toggleMusica.textContent = 'Pausar Música';
        } else {
            musica.pause();
            toggleMusica.textContent = 'Tocar Música';
        }
    });
});