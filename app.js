
let escala = 1;

const si = document.getElementById("si")
const modal = document.getElementById("modal")
const cerrar = document.getElementById("cerrar")
function agrandar(){
    escala +=0.5;
    si.style.transform = `scale(${escala})`;
}

si.addEventListener('click', ()=>{
    confetti({
        particleCount:120,
        angle:60,
        spread: 100,
        origin:{x:0.5, y:0.5},
        colors: ['#ff6f61', "#4e90e2", '#50c878']
    })

    confetti({
        particleCount:120,
        angle: 120,
        spread: 100,
        origin:{x:0.5, y:0.5},
        colors: ['#ff6f61', "#4e90e2", '#50c878']
    })

    modal.showModal();

})

cerrar.addEventListener('click', () => {
      modal.close();
    });

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.close();
    }
});