const button = document.getElementById('loveButton');

button.addEventListener('click', (e) => {
    e.preventDefault(); // evita navegar para "#"

    const numberOfHearts = 100; // agora mais corações
    const body = document.body;

    for (let i = 0; i < numberOfHearts; i++) {
        const heart = document.createElement('span');
        heart.innerText = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = `${Math.random() * window.innerWidth}px`; // posição horizontal aleatória
        heart.style.top = `${window.innerHeight}px`; // começa na parte inferior
        heart.style.fontSize = `${Math.random() * 30 + 10}px`; // tamanho aleatório
        heart.style.opacity = 1;
        heart.style.pointerEvents = 'none';
        heart.style.transition = 'transform 6s ease-out, opacity 6s ease-out'; // animação lenta
        body.appendChild(heart);

        // anima os corações
        setTimeout(() => {
            const xMovement = (Math.random() * 400) - 200; // espalha horizontalmente mais
            const yMovement = - (window.innerHeight + 100 + Math.random() * 200); // sobe para fora da tela
            const rotation = Math.random() * 720;
            heart.style.transform = `translate(${xMovement}px, ${yMovement}px) rotate(${rotation}deg)`;
            heart.style.opacity = 0;
        }, 50);

        // remove após animação
        setTimeout(() => heart.remove(), 6000);
    }
});
