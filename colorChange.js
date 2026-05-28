function colorChange(){
    const colors = ["red", "blue", "green", "yellow", "purple",
         "orange", "pink", "cyan", "magenta", "lime", "teal"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor

}