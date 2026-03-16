import { Component, signal } from '@angular/core';
import { lorem } from 'faker';
//import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  //imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('typing');
  randomText = lorem.sentence();
  enteredText = '';

  onInput(value: string) {
    this.enteredText = value;
  }

  compare(randomText: string, enteredLetter: string) {
  if (!enteredLetter) {
    return 'peding';
  }
    return randomText === enteredLetter ? 'correct' : 'incorrect';
  }
}
