/* SCRIPT.JS - WEDDING QUOTATION INTERACTION LOGIC */

document.addEventListener('DOMContentLoaded', () => {
    initRandomPhoto();
    initScrollReveal();
    init3dTilt();
    initSmoothScroll();
});

/* ----------------------------------------- */
/* 1. SCROLL REVEAL (INTERSECTION OBSERVER)  */
/* ----------------------------------------- */
function initScrollReveal() {
    const triggers = document.querySelectorAll('.scroll-trigger');
    
    // Check if the browser supports native CSS scroll-driven animations
    const hasNativeScrollTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    
    if (!hasNativeScrollTimeline) {
        // Fallback for browsers (like Firefox) that do not support scroll-driven animations
        const observerOptions = {
            root: null, // Viewport
            rootMargin: '0px 0px -10% 0px', // Trigger slightly before entering fully
            threshold: 0.1 // 10% visibility
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Once visible, we can unobserve if we only want entry animations
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        triggers.forEach(trigger => {
            observer.observe(trigger);
        });
    } else {
        // In browsers that support native scroll animations, ensure triggers are visible 
        // because CSS will handle their animations relative to the scroll position
        triggers.forEach(trigger => {
            trigger.classList.add('is-visible');
        });
    }
}

/* ----------------------------------------- */
/* 2. 3D TILT EFFECT ON PORTRAIT PHOTO FRAME  */
/* ----------------------------------------- */
function init3dTilt() {
    const frame = document.querySelector('.image-frame');
    if (!frame) return;

    frame.addEventListener('mousemove', (e) => {
        const rect = frame.getBoundingClientRect();
        const x = e.clientX - rect.left; //x position within the element.
        const y = e.clientY - rect.top;  //y position within the element.
        
        // Normalize coordinates to be -0.5 to 0.5
        const normX = (x / rect.width) - 0.5;
        const normY = (y / rect.height) - 0.5;
        
        // Calculate tilt (max 8 degrees for subtle classiness)
        const tiltX = (normX * 12).toFixed(2);
        const tiltY = (normY * -12).toFixed(2); // Invert Y axis for natural tilt

        // Apply 3D transform
        frame.style.transform = `rotateY(${tiltX}deg) rotateX(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    frame.addEventListener('mouseleave', () => {
        // Reset smoothly
        frame.style.transform = 'rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
    });
}

/* ----------------------------------------- */
/* 3. SMOOTH NAVIGATION                      */
/* ----------------------------------------- */
function initSmoothScroll() {
    const scrollLink = document.querySelector('.scroll-link');
    if (!scrollLink) return;

    scrollLink.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = scrollLink.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

/* ----------------------------------------- */
/* 4. PROPOSAL ACCEPTANCE INTERACTION        */
/* ----------------------------------------- */
function acceptProposal() {
    const acceptBtn = document.getElementById('accept-btn');
    if (!acceptBtn || acceptBtn.classList.contains('accepted')) return;

    // Visual transition to accepted state
    acceptBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" style="margin-right: 8px;">
            <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022z"/>
        </svg>
        Proposal Accepted
    `;
    
    acceptBtn.style.backgroundColor = '#A68A62'; // Accent dark gold
    acceptBtn.style.borderColor = '#A68A62';
    acceptBtn.style.color = '#ffffff';
    acceptBtn.classList.add('accepted');
    acceptBtn.style.cursor = 'default';
    
    // Add success feedback dialog
    const modal = document.createElement('div');
    modal.className = 'custom-notification';
    modal.innerHTML = `
        <div class="notification-content">
            <h3 class="notification-title">Thank You</h3>
            <p class="notification-text">You have successfully accepted the proposal. We will contact you within 24 hours to coordinate the contract signing and reservation fee.</p>
            <button onclick="closeNotification(this)" class="btn btn-primary btn-sm">Close</button>
        </div>
    `;
    
    // Inline styling for the modal notification to keep style.css clean
    Object.assign(modal.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(36, 34, 32, 0.4)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: '10000',
        opacity: '0',
        transition: 'opacity 0.4s ease'
    });

    document.body.appendChild(modal);
    
    // Wait for insertion to transition opacity
    setTimeout(() => {
        modal.style.opacity = '1';
        
        // Add content styling
        const content = modal.querySelector('.notification-content');
        Object.assign(content.style, {
            background: '#FAF8F5',
            padding: '2.5rem',
            maxWidth: '450px',
            width: '90%',
            textAlign: 'center',
            border: '1px solid #C5A880',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
            transform: 'translateY(20px)',
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        });
        
        const title = modal.querySelector('.notification-title');
        Object.assign(title.style, {
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '2rem',
            marginBottom: '1rem',
            fontWeight: '400',
            color: '#242220'
        });

        const text = modal.querySelector('.notification-text');
        Object.assign(text.style, {
            fontFamily: "'Jost', sans-serif",
            fontSize: '0.9rem',
            color: '#6B6560',
            marginBottom: '2rem',
            lineHeight: '1.5'
        });

        const btn = modal.querySelector('button');
        Object.assign(btn.style, {
            padding: '0.8rem 1.8rem',
            fontSize: '0.75rem'
        });
        
        setTimeout(() => {
            content.style.transform = 'translateY(0)';
        }, 50);

    }, 50);
}

function closeNotification(button) {
    const modal = button.closest('.custom-notification');
    if (!modal) return;
    
    modal.style.opacity = '0';
    const content = modal.querySelector('.notification-content');
    content.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        modal.remove();
    }, 400);
}

/* ----------------------------------------- */
/* 5. RANDOM PHOTO ROTATION                  */
/* ----------------------------------------- */
function initRandomPhoto() {
    const portraitImg = document.querySelector('.couple-portrait');
    if (!portraitImg) return;
    
    const photos = [
        'assets/wedding1.jpg',
        'assets/wedding2.jpg',
        'assets/wedding3.jpg',
        'assets/wedding4.jpg',
        'assets/wedding5.jpg',
        'assets/wedding6.jpg'
    ];
    
    // Select an initial random photo on page load
    let currentIndex = Math.floor(Math.random() * photos.length);
    portraitImg.src = photos[currentIndex];
    
    // Cycle to a different random photo instantly every 6 seconds
    setInterval(() => {
        // Find a new random index that is different from current
        let nextIndex = Math.floor(Math.random() * photos.length);
        while (nextIndex === currentIndex) {
            nextIndex = Math.floor(Math.random() * photos.length);
        }
        currentIndex = nextIndex;
        
        // Swap source instantly
        portraitImg.src = photos[currentIndex];
    }, 6000);
}
