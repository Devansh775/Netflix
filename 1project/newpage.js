// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Go back function
function goBack() {
    window.location.href = 'index.html';
}

// Add hover effects to movie cards
document.querySelectorAll('.movie-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Profile dropdown functionality
const profile = document.querySelector('.profile');
profile.addEventListener('click', function() {
    console.log('Profile clicked');
}); 
 