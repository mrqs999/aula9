let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

var retangulo = {
    x: 0,
    y: 0,
    altura: 50,
    largura: 50,
    cor: "blue",
    desenha: function(){
        ctx.beginPath();
        ctx.fillStyle = this.cor;
        ctx.clearRect(0,0,400,400)
        ctx.fillRect(this.x,this.y,this.largura,this.altura);
        ctx.closePath();
    }
}

let direction =1
function animacao(){
    
    retangulo.x = retangulo.x + 1;
    retangulo.desenha();
    requestAnimationFrame(animacao)
}
animacao();
document.addEventListener('keydown',function(evento){
    tecla = evento.key;
    console.log(tecla);
    if(tecla == 'ArrowUp')   {retangulo.y = retangulo.y-1}  
    if(tecla == 'ArrowDown') {retangulo.y = retangulo.y+1}  
    if(tecla == 'ArrowLeft') {retangulo.x = retangulo.x-1}  
    if(tecla == 'ArrowRight'){retangulo.x = retangulo.x+1}  
})
