// Wait for entire DOM to load safely
document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. STAR & PARTICLE BACKGROUND ANIMATION
       ========================================= */
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    
    // Set Canvas accurately to User's screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];
    const numberOfParticles = 80;

    // Blueprint for a single Star/Particle 
    class Particle {
        constructor() {
            // Generate Random Starting Coordinates
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            // Generate Random Size and Velocity (Floating effect)
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            
            // Randomly pick a Gradient Neon Color matching the CSS themes
            // ~50% chance for Neon Blue (#00d2ff) or Neon Purple (#8a2be2)
            this.color = Math.random() > 0.5 ? '#00d2ff' : '#8a2be2';
        }
        
        // Frame-by-frame physics/travel update
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Continuously wrap particles around the screen without disappearing
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }
        
        // Paint the particle rendering it to the Canvas UI
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Add a soft glow behind the particle for that "Modern UI" effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
        }
    }

    // Generator function executing Particle loops
    function initParticles() {
        particlesArray = [];
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    // Dedicated Animation Recursion Call Loop
    function animateParticles() {
        // Clear screen every frame avoiding drawing trails
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw and iterate
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animateParticles); // Recursively execute infinitely
    }

    // Call systems immediately
    initParticles();
    animateParticles();

    // Prevent distortion if User resizes browser window natively
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles(); // Restarts clean map securely 
    });


    /* =========================================
       2. SCROLL & PARALLAX EVENT BINDINGS
       ========================================= */
    const parallaxBg = document.getElementById('parallax-bg');
    const heroImg = document.getElementById('hero-img');
    const nav = document.getElementById('main-nav');

    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;
        
        // As you scroll fast down, this scrolls the background up slightly slower giving massive depth
        if(parallaxBg) {
            parallaxBg.style.transform = `translateY(${scrollY * 0.35}px)`;
        }

        if(heroImg && scrollY < window.innerHeight) {
            heroImg.style.transform = `translateY(${scrollY * 0.15}px) rotate(${scrollY * 0.05}deg)`;
        }
        
        // Shift Navbar UI to opaque dark solid style if User breaks top 50px boundary
        if (scrollY > 50) {
            nav.style.background = 'rgba(10, 10, 20, 0.9)';
            nav.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
        } else {
            nav.style.background = 'var(--glass-bg)';
            nav.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.4)';
        }
    });


    /* =========================================
       3. INTERACTIVE 3D JS FLOAT HOVER LOGIC
       ========================================= */
    const cards = document.querySelectorAll('.glass-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            // Log boundaries mapping mouse axis coordinates
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const rotateX = -y * 0.05;
            const rotateY = x * 0.05;
            
            // Pauses the automated CSS Float Keyframes, preventing collision with logic below
            card.style.animationPlayState = 'paused';
            card.style.transform = `translateY(-20px) scale(1.05) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        // Mouse leaves entirely
        card.addEventListener('mouseleave', () => {
            // Nulls inline JS styles allowing CSS floating keyframes to re-take control softly
            card.style.transform = '';
            card.style.animationPlayState = 'running';
        });
    });


    /* =========================================
       4. OBSERVER (SCROLL ANIMATIONS)
       ========================================= */
    // Determines how much screen space element enters before appearing
    const observerOptions = {
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px"
    };

    // Constructing intersection Engine Observer
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Assign CSS Key 'visible' handling opacities natively
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible'); // Remove for reversing animation upwards
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.scroll-animate');
    animateElements.forEach(el => scrollObserver.observe(el));
});
