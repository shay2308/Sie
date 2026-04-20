window.addEventListener('DOMContentLoaded', () => {
    // Wait 2.5 seconds, then hide splash and show main site
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 2500); 
});
