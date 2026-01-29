import { Component } from '@angular/core';

@Component({
  selector: 'app-event-binding',
  imports: [],
  templateUrl: './event-binding.html',
  styleUrl: './event-binding.css',
})
export class EventBinding {
  naranjas = 0;

  sumar() {
    this.naranjas++;
  }

  restar() {
    this.naranjas--;
  }
}
