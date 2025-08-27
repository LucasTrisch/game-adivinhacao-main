import axios from 'axios';

const appDiv = document.getElementById("app");
const dificuldade = appDiv.dataset.dificuldade;

const imageDiv = document.getElementById("image");
const imageId = imageDiv.dataset.image;

let tentativas = 0;

document.getElementById("guess-button").addEventListener("click", function () {
    let valor = document.getElementById("guess-input").value;
    if (valor == imageId) {
    if(codico === valor){
        alert("Você acertou!");
        }else if(tentativas <5){
            document.querySelector(".vidas span:not(.perdida")
            .classList.add("perdida");
    }
    tentativas++;
    getImage();
} else {
    alert("você perdeu ! Não prestou atenção:(");
    location.reload();
}getImage();

export function getImage() {
    axios.get("/classic/image", {
        params: {
            dificuldade: dificuldade,
            tentativas: tentativas,
            tecnologia: imageId
        }
    }).then(res => {
        const img = document.getElementById("guess-image");
        img.src = res.data.image;
    });
}
}