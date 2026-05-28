function colorChange(){
    const colors = ["red", "blue", "green", "yellow", "purple",
         "orange", "pink", "cyan", "magenta", "lime", "teal"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor
}
function mostrarMensaje() {
    alert("¡Sabía que elegirías este! 🥰 Te amo muchísimo gracias por estar siempre conmigo y por hacerme tan feliz. ¡Eres la mejor! 💗✨");
}
function esquivarBoton(boton) {
    boton.style.position = 'fixed';
    
    const anchoMaximo = window.innerWidth - boton.offsetWidth - 20;
    const altoMaximo = window.innerHeight - boton.offsetHeight - 20;
    
    const coordenadaX = Math.floor(Math.random() * anchoMaximo);
    const coordenadaY = Math.floor(Math.random() * altoMaximo);
    
    boton.style.left = coordenadaX + 'px';
    boton.style.top = coordenadaY + 'px';
}