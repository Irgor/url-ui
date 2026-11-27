import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShortenerService } from '../../services/shortener.service';

@Component({
  selector: 'app-shorten',
  imports: [FormsModule],
  templateUrl: './shorten.html',
  styleUrl: './shorten.scss',
})
export class Shorten {

  url: string = '';
  api: string = ''

  constructor(shortener: ShortenerService) { 
    this.api = shortener.base
  }

  public shortURL(): void {

  }
}
