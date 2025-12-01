document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que el formulario se envíe de forma predeterminada

    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    // --- Configuración de la Contraseña ---
    // ¡CAMBIA 'madelin' y 'teamo' por la combinación que quieras!
    const CORRECT_USER = 'madelin';
    const CORRECT_PASS = 'teamo'; 
    // ---------------------------------------

    if (usernameInput === CORRECT_USER && passwordInput === CORRECT_PASS) {
        document.getElementById('loginContainer').classList.add('hidden');
        document.getElementById('contentContainer').classList.remove('hidden');
        errorMessage.textContent = '';
        
        // Inicia la animación de corazones/burbujas
        startHeartAnimation();
    } else {
        errorMessage.textContent = 'Usuario o Contraseña incorrectos. ¡Inténtalo de nuevo, mi amor!';
    }
});

function startHeartAnimation() {
    const heartContainer = document.getElementById('heartContainer');
    const messages = [
        "Mi vida", "Te amo", "Mi sol", "Madelin ❤️", "Eres mi todo", "Mi Reina"
    ];

    // Crea 20 corazones y los anima
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createHeart(heartContainer, messages);
        }, i * 500); // Aparece un corazón cada 0.5 segundos
    }
}

function createHeart(container, messages) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Posición inicial aleatoria en la parte inferior
    const randomLeft = Math.random() * 100; // 0% a 100% de la pantalla
    heart.style.left = `${randomLeft}vw`; 
    
    // Tiempo de animación aleatorio para que se vean diferentes
    const randomDuration = 8 + Math.random() * 4; // Entre 8s y 12s
    heart.style.animationDuration = `${randomDuration}s`;
    
    // Mensaje dentro del "corazón-burbuja"
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    heart.textContent = randomMessage;
    heart.style.color = 'white';
    heart.style.fontSize = '10px';
    heart.style.fontWeight = 'bold';
    heart.style.paddingTop = '5px'; // Centrar el texto
    
    container.appendChild(heart);

    // Elimina el corazón después de que termine la animación para no sobrecargar el navegador
    setTimeout(() => {
        heart.remove();
    }, (randomDuration + 1) * 1000); 
}