document.addEventListener("DOMContentLoaded", () => {
    // ---- Copy to Clipboard logic ----
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            const element = document.getElementById(targetId);
            
            if (!element) return;

            const textToCopy = element.innerText;

            navigator.clipboard.writeText(textToCopy).then(() => {
                // Save original HTML (icon + text)
                const originalHtml = button.innerHTML;
                
                // Visual feedback
                button.innerHTML = '<i class="fa-solid fa-check"></i> Copiado!';
                button.classList.add('copied');
                
                // Remove effect after 2 seconds
                setTimeout(() => {
                    button.innerHTML = originalHtml;
                    button.classList.remove('copied');
                }, 2000);
            }).catch(err => {
                console.error("Failed to copy text: ", err);
                alert("Error al copiar al portapapeles.");
            });
        });
    });

    // ---- Sidebar Navigation Active State Logic ----
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.step-card');

    // Create an Intersection Observer to handle active link states on scroll
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Find matching link and add active class
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Smooth scroll for nav links (optional since CSS handles scroll-behavior natively if set, but good for precise control)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
