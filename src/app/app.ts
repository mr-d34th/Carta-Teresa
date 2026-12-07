import { Component, inject, signal, effect } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Carta } from './carta/carta';
import { MusicaService } from './carta/musica.service';

@Component({
  selector: 'app-root',
  imports: [Carta],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly doc = inject(DOCUMENT);
  readonly musica = inject(MusicaService);

  readonly showWarning = signal(true);

  constructor() {
    effect(() => {
      this.doc.body.style.overflow = this.showWarning() ? 'hidden' : '';
    });
  }

  continuar(): void {
    this.musica.preparar(); // desbloquea el audio con este clic
    this.showWarning.set(false);
  }

  abrirCarta(): void {
    this.doc.getElementById('letter-content')?.scrollIntoView({ behavior: 'smooth' });
  }
}