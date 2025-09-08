import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from './card/card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CardComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly posts = [
    {
      title : "Neil Tree",
      imageUrl: "assets/tree.jpeg",
      username: 'nature',
      content: "I saw this neat free today"
    },
    {
      title : "Snowy Mountain",
      imageUrl: "assets/mountain.jpeg",
      username: 'mountainlover',
      content: "Here is a picture of a snowy mountain"
    },
    {
      title : "Mountain Biking",
      imageUrl: "assets/biking.jpeg",
      username: 'biking12222',
      content: "I did some biking today"
    }
  ]
}
