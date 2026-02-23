document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Efecto Scroll Suave para los enlaces del menú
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

    // 2. Animación de "Aparición" (Fade up) al hacer scroll
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100; // Cuándo empieza a aparecer

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    // 3. Envío de correo mediante mailto (Frontend puro)

    const form = document.getElementById('contact-form');
    const toast = document.getElementById('toast-success');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Evitamos que la página se recargue
            
            // Recogemos los datos
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const mensaje = document.getElementById('mensaje').value;
            
            const destino = "khlluna@hotmail.es";
            
            // Preparamos el asunto y cuerpo
            const asunto = encodeURIComponent(`Nuevo contacto web: ${nombre}`);
            const cuerpo = encodeURIComponent(`Hola Ignacio,\n\nTienes un nuevo mensaje desde la web de Syncrona:\n\nNombre: ${nombre}\nEmail: ${email}\n\nMensaje:\n${mensaje}`);
            
            // 1. Abrimos el gestor de correo
            window.location.href = `mailto:${destino}?subject=${asunto}&body=${cuerpo}`;
            
            // 2. Mostramos el Popup
            if (toast) {
                toast.classList.add('show');
                
                // Lo ocultamos después de 4 segundos
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 4000);
            }
            
            // 3. Limpiamos el formulario para que quede como nuevo
            form.reset();
        });
    }
// --- Menú Hamburguesa ---
    const hamburger = document.getElementById('hamburger');
    const navLinksMenu = document.getElementById('nav-links');
    const mobileLinks = document.querySelectorAll('.nav-links a');

    if (hamburger) {
        // Al hacer clic en la hamburguesa, se abre o cierra el menú
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinksMenu.classList.toggle('active');
        });

        // Al hacer clic en un enlace del móvil, se cierra el menú automáticamente
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinksMenu.classList.remove('active');
            });
        });
    } 

    // Disparar la función al cargar la página y al hacer scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Para que el Hero (inicio) aparezca nada más cargar
});