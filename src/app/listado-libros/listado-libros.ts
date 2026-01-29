import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { ModalLibro } from "../modal-libro/modal-libro";


@Component({
  selector: 'app-listado-libros',
  imports: [FormsModule, ModalLibro],
  templateUrl: './listado-libros.html',
  styleUrl: './listado-libros.css',
})
export class ListadoLibros {

  showModal = false;

  libroSeleccionado : Libro = {};

  listaLibros : Libro[] = [libroUno, libroDos, libroTres, libroCuatro, libroCinco, libroSeis];
  
  messageToChild:Libro = {} ;

  cerrarModal() {
    this.showModal = false;
  }

  abrirModal(libroClicado : Libro) {
    this.showModal = true;
    this.libroSeleccionado = libroClicado;
    this.messageToChild = libroClicado;
  }
  
}

type Libro = {
  titulo? : string;
  autor? : string;
  anyoPubli? : string;
  editorial? : string;
  paginas? : number;
  descripcion? : string
}

let libroUno : Libro = {
  titulo : "La princesa prometida",
  autor : "William Goldman",
  anyoPubli : "2018",
  editorial : "Atico de los Libros",
  paginas : 392,
  descripcion : "Tras la muerte de su amado Westley, la bella Buttercup se compromete con Humperdinck, un malvado y mentiroso príncipe, para evitar una guerra. Pero, antes de la boda, una banda de mercenarios formada por Íñigo Montoya, el mejor espadachín del mundo Vizzini, el hombre más inteligente del mundo; y Fezzik, el más fuerte, secuestra a la joven, y un misterioso pirata retará a los secuestradores para hacerse con la princesa."
}

let libroDos : Libro = {
  titulo : "El hogar de Miss Peregrine para niños peculiares",
  autor : "Ransom Riggs",
  anyoPubli : "2019",
  editorial : "Crossbooks",
  paginas : 416,
  descripcion : "El hogar de Miss Peregrine para niños peculiares es una enigmática historia sobre niños extraordinarios y monstruos oscuros; una fantasía escalofriante ilustrada con inquietantes fotografías vintage que deleitará a jóvenes y adultos. De niño, Jacob creó un vinculo muy especial con su abuelo, que le contaba extrañas historias y le enseñaba fotografías de niñas levitando y niños invisibles. Ahora, siguiendo la pista de una misteriosa carta, emprende un viaje hacia la isla remota de Gales en la que su abuelo se crió. Allí, encuentra vivos a los niños y niñas de las fotografías aunque los lugareños afirmen que murieron hace muchos años."
}

let libroTres : Libro = {
  titulo : "50 revolcones que cambiaron la historia",
  autor : "Medieval Bravo",
  anyoPubli : "2016",
  editorial : "Ediciones Martínez Roca",
  paginas : 240,
  descripcion : "Si el amor mueve montañas, el sexo, en todas sus variantes, ha desencadenado terremotos que ha sacudido el curso de la Historia desde la antigüedad hasta nuestros días. Aquí van 50 ejemplos.A través de los devaneos sexuales de 50 personajes de todas las épocas y lugares, el libro muestra cómo muchas veces los grandes personajes de la historia han actuado llevados por sus pasiones y no por las razones. Personajes tan variopintos como Cleopatra o Isabel II deEspaña; Calígula o el marqués de Sade; Enrique VIII o la princesa de Éboli; Catalina de Rusia o Mary Ann Hall, todos comparten una afición por el sexo que cambió el curso de la Historia."
}

let libroCuatro : Libro = {
  titulo : "El temor de un hombre sabio",
  autor : "Patrick Rothfuss",
  anyoPubli : "2011",
  editorial : "Plaza & Janes",
  paginas : 1200,
  descripcion : "«Todo hombre sabio teme tres cosas: la tormenta en el mar, la noche sin luna y la ira de un hombre amable». El hombre había desaparecido. El mito no. Músico, mendigo, ladrón, estudiante, mago, trotamundos, héroe y asesino, Kvothe había borrado su rastro. Y ni siquiera ahora que le han encontrado, ni siquiera ahora que las tinieblas invaden los rincones del mundo, está dispuesto a regresar. Pero su historia prosigue, la aventura continúa, y Kvothe seguirá contándola para revelar la verdad tras la leyenda. «Me llamo Kvothe. Quizá hayas oído hablar de mí...»"
}

let libroCinco : Libro = {
  titulo : "El temor de un hombre sabio",
  autor : "Patrick Rothfuss",
  anyoPubli : "2011",
  editorial : "Plaza & Janes",
  paginas : 1200,
  descripcion : "«Todo hombre sabio teme tres cosas: la tormenta en el mar, la noche sin luna y la ira de un hombre amable». El hombre había desaparecido. El mito no. Músico, mendigo, ladrón, estudiante, mago, trotamundos, héroe y asesino, Kvothe había borrado su rastro. Y ni siquiera ahora que le han encontrado, ni siquiera ahora que las tinieblas invaden los rincones del mundo, está dispuesto a regresar. Pero su historia prosigue, la aventura continúa, y Kvothe seguirá contándola para revelar la verdad tras la leyenda. «Me llamo Kvothe. Quizá hayas oído hablar de mí...»"
}

let libroSeis : Libro = {
  titulo : "Odessa i el món secret dels llibres",
  autor : "Peter Van Olmen",
  anyoPubli : "2012",
  editorial : "La Galera, Sau",
  paginas : 496,
  descripcion : "L''Odessa, una nena de dotze anys, descobreix Scribòpolis, una ciutat on viuen els escriptors més coneguts de tota la història, on mitjançant una pols especial es pot fer sortir d''un llibre tot el que conté: coses, animals, personatges... I també hi ha un llibre en blanc, Librus, que té la capacitat de convertir en realitat tot el que s''hi escriu. És, doncs, una eina molt poderosa, i la gent de Scribòpolis vol evitar de totes totes que arribi a mans de Mab�rak, un escriptor ambiciós i ressentit. Però no tothom pot escriure al Librus; només pot fer-ho l''Elegit. L''Odessa només vol trobar el seu pare, i es troba de sobte enmig d''aventures, conspiracions i enigmes en un fascinant món paral·lel on viuen les muses, els cavallers de la Taula Rodona, personatges mitològics i els grans escriptors de la literatura universal."
}

