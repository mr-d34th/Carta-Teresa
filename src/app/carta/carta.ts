import { Component, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { VERDADES } from './verdades.data';
import { RevealDirective } from './reveal.directive';
import { MusicaZonaDirective } from './musica-zona.directive';
import { MusicaService } from './musica.service';

@Component({
  selector: 'app-carta',
  imports: [RevealDirective, MusicaZonaDirective],
  templateUrl: './carta.html',
})
export class Carta {
  private readonly doc = inject(DOCUMENT);
  readonly musica = inject(MusicaService);
  readonly verdades = VERDADES;

  volverInicio(): void {
    this.doc.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
  }
}