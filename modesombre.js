const boutonModeSombre = document.getElementById('modesombre');
const modeSombreActif = localStorage.getItem('modeSombre') === 'true';

if (modeSombreActif) {
    document.body.classList.add('mode-sombre');
}

if (boutonModeSombre) {
    boutonModeSombre.textContent = modeSombreActif ? '☀️' : '🌙';

    boutonModeSombre.addEventListener('click', function(event) {
        event.preventDefault();
        document.body.classList.toggle('mode-sombre');

        const modeSombreActif = document.body.classList.contains('mode-sombre');
        boutonModeSombre.textContent = modeSombreActif ? '☀️' : '🌙';
        localStorage.setItem('modeSombre', modeSombreActif);
    });
}