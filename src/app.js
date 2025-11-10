import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here

  const sujeto = ['El niño', 'Mi gato', 'La abuela', 'El vecino']
  const verbo = ['se robó', 'mordió', 'se llevó', 'se quedó']
  const sustantivo = ['mis notas', 'la comida', 'el coche', 'mi uniforme']
  const adverbio = ['ayer', 'esta mañana', 'el viernes', 'por la tarde']

  function indexRandom(array) {
    const i = Math.floor(Math.random() * array.length)
    return array[i]
  }

let subject = indexRandom(sujeto)
let verb = indexRandom(verbo)
let noun = indexRandom(sustantivo)
let adverb = indexRandom(adverbio)

document.getElementById('excuse').textContent = `${(subject)} ${verb} ${noun} ${adverb}`

};
