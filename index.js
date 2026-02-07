       // ========================================
        // CONFIGURACIÓN EMAILJS
        // ========================================
        // Sigue estos pasos para configurar EmailJS:
        // 1. Ve a https://www.emailjs.com/ y crea una cuenta GRATIS
        // 2. Verifica tu email
        // 3. En el Dashboard, ve a "Email Services" y conecta tu Gmail (o el email que prefieras)
        // 4. Ve a "Email Templates" y crea uno nuevo con este formato:
        //    Subject: Nuevo mensaje de {{from_name}}
        //    Body:
        //    Nombre: {{from_name}}
        //    Email: {{from_email}}
        //    Asunto: {{subject}}
        //    
        //    Mensaje:
        //    {{message}}
        // 5. Copia estos 3 valores y pégalos abajo:
        
        const EMAILJS_CONFIG = {
            PUBLIC_KEY: 'v61MiXbAVLT85AlgR',      // Tu Public Key de EmailJS
            SERVICE_ID: 'service_rdj1h6r',      // Tu Service ID (ej: 'service_abc123')
            TEMPLATE_ID: 'template_tvrgo52'     // Tu Template ID (ej: 'template_xyz789')
        };
        
        // ========================================
        // CONFIGURACIÓN WHATSAPP
        // ========================================
        const WHATSAPP_NUMBER = '573208326952'; // Tu número ya configurado
        
        // Inicializar EmailJS
        (function() {
            emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        })();
        
        // ========================================
        // FUNCIONES DE WHATSAPP
        // ========================================
        
        function openWhatsApp() {
            const message = encodeURIComponent('¡Hi! I would like to talk about a project I have on mind.');
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
        }
        
        function sendToWhatsApp() {
            const form = document.getElementById('contactForm');
            const formData = new FormData(form);
            
            const nombre = formData.get('nombre');
            const email = formData.get('email');
            const asunto = formData.get('asunto');
            const mensaje = formData.get('mensaje');
            
            if (!nombre || !email || !asunto || !mensaje) {
                alert('Please complete all fields on the form.');
                return;
            }
            
            const whatsappMessage = `
*Nuevo mensaje de Contact*

*Nombre:* ${nombre}
*Email:* ${email}
*Asunto:* ${asunto}

*Mensaje:*
${mensaje}
            `.trim();
            
            const encodedMessage = encodeURIComponent(whatsappMessage);
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
        }
        
        // ========================================
        // FUNCIÓN DE ENVÍO POR EMAIL (EmailJS)
        // ========================================
        
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Verificar que EmailJS esté configurado
            if (EMAILJS_CONFIG.PUBLIC_KEY === 'TU_PUBLIC_KEY_AQUI' || 
                EMAILJS_CONFIG.SERVICE_ID === 'TU_SERVICE_ID_AQUI' || 
                EMAILJS_CONFIG.TEMPLATE_ID === 'TU_TEMPLATE_ID_AQUI') {
                alert('⚠️ EmailJS no está configurado aún.\n\n' +
                      'Para recibir emails:\n' +
                      '1. Ve a https://www.emailjs.com/\n' +
                      '2. Crea una cuenta gratis\n' +
                      '3. Configura tu servicio de email\n' +
                      '4. Copia tus credenciales en el código JavaScript\n\n' +
                      'Mientras tanto, usa el botón verde "Enviar por WhatsApp" que sí funciona.');
                return;
            }
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Cambiar botón a estado "enviando"
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <svg class="animate-spin h-5 w-5 mr-2 inline" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Enviando...
            `;
            
            // Preparar parámetros para EmailJS
            const templateParams = {
                from_name: this.nombre.value,
                from_email: this.email.value,
                subject: this.asunto.value,
                message: this.mensaje.value
            };
            
            // Enviar email usando EmailJS
            emailjs.send(
                EMAILJS_CONFIG.SERVICE_ID,
                EMAILJS_CONFIG.TEMPLATE_ID,
                templateParams
            )
            .then(function(response) {
                console.log('Email sent!', response.status, response.text);
                
                // Mostrar mensaje de éxito
                submitBtn.innerHTML = `
                    <svg class="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Sent!
                `;
                
                // Limpiar formulario
                document.getElementById('contactForm').reset();
                
                // Restaurar botón después de 3 segundos
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                }, 3000);
                
                // Mostrar alerta de éxito
                alert('✅ Message sent successfully!\n\nI will get back to you soon. Thank you for contacting me.');
                
            }, function(error) {
                console.error('Error al enviar:', error);
                
                // Restaurar botón
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                
                // Mostrar error
                alert('❌ There was an error sending the message.\n\n' +
                      'Please try:\n' +
                      '1. Use the green “Send via WhatsApp” button\n' +
                      '2. Or write to me directly at: jesgarzont@gmail.com\n\n' +
                      'Technical error: ' + error.text);
            });
        });
        
        // ========================================
        // ANIMACIONES Y NAVEGACIÓN
        // ========================================
        
        // Smooth scroll para los enlaces de navegación
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Animación al hacer scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.project-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });