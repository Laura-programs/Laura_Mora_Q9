import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgIf } from "../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-modal-libro',
  imports: [],
  templateUrl: './modal-libro.html',
  styleUrl: './modal-libro.css',
})
export class ModalLibro {
  @Input()
  messageFromFather!: Libro;
  @Input()
  visible = false;
  @Input()
  title = "El libro elegido";

  @Output()
  confirmed = new EventEmitter<void>();

  confirm() {
    console.log(this.messageFromFather.titulo)
    this.confirmed.emit();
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
