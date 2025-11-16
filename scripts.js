const grumpyCat = document.getElementById('grumpyCat');
const speechBubble = document.getElementById('speechBubble');
const catMessage = document.getElementById('catMessage');

grumpyCat.addEventListener('click', function() {
    // Add shake animation
    grumpyCat.classList.add('shake');
    
    // Show speech bubble with "NO"
    catMessage.textContent = 'NO!';
    speechBubble.classList.add('show');
    
    // Remove shake animation after it completes
    setTimeout(() => {
        grumpyCat.classList.remove('shake');
    }, 300);
    
    // Hide speech bubble after 2 seconds
    setTimeout(() => {
        speechBubble.classList.remove('show');
    }, 2000);
});

// Optional: Also respond to keypress for accessibility
document.addEventListener('keydown', function(event) {
    if (event.code === 'Space' || event.code === 'Enter') {
        event.preventDefault();
        grumpyCat.click();
    }
});

