const boutonModeSombre = document.getElementById('modesombre');

boutonModeSombre.addEventListener('click', function(event) {
    event.preventDefault();
    document.body.classList.toggle('mode-sombre');

    if (document.body.classList.contains('mode-sombre')) {
        boutonModeSombre.textContent = '☀️';
    } else {
        boutonModeSombre.textContent = '🌙';
    }
});