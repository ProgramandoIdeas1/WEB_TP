 // === Carga con window.onload (Ahora sí, carga instantánea) ===
    window.onload = function() {
        const loader = document.getElementById('loader');
        
        loader.style.opacity = '0';
        document.body.style.overflow = 'auto'; // Habilitar el scroll
        
        setTimeout(() => {
            loader.style.display = 'none';
            
            // INTENTO DE AUTOPLAY: 
            // Esto intenta iniciar la música inmediatamente después de la carga. 
            // Si el navegador lo bloquea, el usuario debe usar el botón de control.
            const backgroundMusic = document.getElementById('backgroundMusic');
            if (backgroundMusic) {
                backgroundMusic.play().catch(e => {
                    console.info("El navegador bloqueó el Autoplay. Use el botón de control.");
                    // Muestra el botón de pausa aunque la música no haya iniciado, 
                    // para que el usuario pueda interactuar.
                });
            }
        }, 400); 
    }

    // === Sonidos de Interacción y Fondo ===
    const hoverSound = document.getElementById('hoverSound');
    const backgroundMusic = document.getElementById('backgroundMusic');
    const musicToggle = document.getElementById('musicToggle');
    
    function playHoverSound() {
        if (hoverSound) {
            hoverSound.currentTime = 0; 
            hoverSound.play().catch(e => {
                console.warn("Error de Autoplay del Hover:", e);
            });
        }
    }

    // Asignar el sonido a las tarjetas al pasar el ratón
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', playHoverSound);
    });
    
    // === Control de Música de Fondo (Toggle) ===
    if (musicToggle && backgroundMusic) {
        musicToggle.addEventListener('click', () => {
            const icon = musicToggle.querySelector('ion-icon');
            
            if (backgroundMusic.paused) {
                // Tocar la música
                backgroundMusic.play().catch(e => {
                     // Si la reproducción falla (por políticas de Autoplay), alertamos.
                    console.error("Error al intentar reproducir la música:", e);
                    const toast = document.createElement('div');
                    toast.className = 'position-fixed bottom-0 end-0 m-3 alert alert-danger';
                    toast.style.cssText = `z-index: 1100; font-family: 'Orbitron', sans-serif;`;
                    toast.textContent = '¡Error! Necesitas interactuar con la página para activar el audio.';
                    document.body.appendChild(toast);
                    setTimeout(() => toast.remove(), 4000);
                });
                icon.setAttribute('name', 'volume-high-outline');
                musicToggle.setAttribute('aria-label', 'Pausar música de fondo');
            } else {
                // Pausar la música
                backgroundMusic.pause();
                icon.setAttribute('name', 'volume-mute-outline');
                musicToggle.setAttribute('aria-label', 'Reproducir música de fondo');
            }
        });
        
        // Inicializar el ícono en caso de que el autoplay haya funcionado
        backgroundMusic.addEventListener('play', () => {
            musicToggle.querySelector('ion-icon').setAttribute('name', 'volume-high-outline');
        });
        backgroundMusic.addEventListener('pause', () => {
            musicToggle.querySelector('ion-icon').setAttribute('name', 'volume-mute-outline');
        });
    }

    // === Vista previa con WhatsApp ===
    document.querySelectorAll('.card-img-top[data-bs-target="#previewModal"]').forEach(img => {
      img.addEventListener('click', function() {
        const imgSrc = (this.getAttribute('data-img') || '').trim();
        const title = (this.getAttribute('data-name') || 'Diseño').trim();
        
        const previewImg = document.getElementById('previewImage');
        const previewTitle = document.getElementById('previewTitle');
        
        previewImg.src = imgSrc;
        previewTitle.textContent = title;
        
        // Asignar la acción de WhatsApp al hacer clic en la imagen del modal
        previewImg.onclick = () => {
          const msg = encodeURIComponent(`Hola, me interesa la tarjeta "${title}" que vi en el portafolio.`);
          window.open(`https://wa.me/59176248462?text=${msg}`, '_blank', 'noopener,noreferrer');
        };
        
        previewImg.onerror = () => {
          previewImg.src = 'https://via.placeholder.com/600x400/ff0000/ffffff?text=Error+Cargando+Imagen';
          previewImg.onclick = null;
        };
      });
    });

    // === Formulario ===
    document.getElementById('contactForm')?.addEventListener('submit', function(e) {
      e.preventDefault();

      const form = e.target;

      //Captura valores del form
      const nombre = form.nombre.value.trim();
      //const email = form.email.value.trim();
      const rubro = form.rubro.value.trim();
      const idea = form.idea.value.trim();
      //const telefono = form.telefono.value.trim();      

      // Número de WhatsApp (debe coincidir con el flotante)
      const phoneNumber = '59176248462'; 

      // Construir el mensaje de WhatsApp, usando %0A para saltos de línea
      //const fullMessage = `¡Hola! Vengo del sitio web y quiero solicitar un diseño de tarjeta.%0A%0A*DATOS DE CONTACTO*%0ANombre: ${nombre}%0AEmail: ${email}%0ARubro: ${rubro}%0ATeléfono: ${telefono}%0A%0A*IDEA DE DISEÑO*%0A${idea}%0A%0A---%0A_Enviado desde el formulario de contacto_`;
      const fullMessage = `¡Hola! Vengo del sitio web y quiero solicitar un diseño de tarjeta.%0A%0A*_DATOS DE CONTACTO:_*%0ANombre: ${nombre}%0ARubro: ${rubro}%0A%0A*_IDEA DE DISEÑO:_*%0A${idea}%0A%0A---%0A_Enviado desde el formulario de contacto_`;
      
      // Abrir WhatsApp con el mensaje pre-llenado
      window.open(`https://wa.me/${phoneNumber}?text=${fullMessage}`, '_blank', 'noopener,noreferrer');
      
      // Ocultar el modal y mostrar notificación de redirección
      const modal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
      modal.hide();
      this.reset();

       const toast = document.createElement('div');
      toast.className = 'position-fixed bottom-0 end-0 m-3 alert alert-success';
      toast.style.cssText = `
        z-index: 1100;
        background: linear-gradient(to right, var(--neon-purple), var(--neon-blue));
        color: white;
        border: none;
        border-radius: 8px;
        font-family: 'Orbitron', sans-serif;
        font-weight: 700;
      `;
      //toast.textContent = '¡Gracias! Hemos recibido tu solicitud. Nos contactaremos pronto.';
      toast.textContent = 'Abriendo WhatsApp... ¡Tu solicitud está lista para enviar!';
      document.body.appendChild(toast);
      
      setTimeout(() => toast.remove(), 4000);
      //this.reset();
    });

    // === Modo claro/oscuro ===
    const modeToggle = document.getElementById('modeToggle');
    const body = document.body;
    
    // Inicializar el tema desde localStorage
    if (localStorage.getItem('theme') === 'light') {
      body.classList.add('light-mode');
      modeToggle.setAttribute('aria-label', 'Cambiar a modo oscuro');
    }
    
    // Toggle
    modeToggle.addEventListener('click', () => {
      body.classList.toggle('light-mode');
      const isLight = body.classList.contains('light-mode');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      modeToggle.setAttribute('aria-label', isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
    });

    // === WhatsApp flotante (animación) ===
    const whatsappFloat = document.getElementById('whatsappFloat');
    whatsappFloat.addEventListener('mouseenter', () => {
      whatsappFloat.style.transform = 'scale(1.1)';
    });
    whatsappFloat.addEventListener('mouseleave', () => {
      whatsappFloat.style.transform = 'scale(1)';
    });