import { Directive, ElementRef, OnDestroy, OnInit, PLATFORM_ID, inject, input } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MusicaService } from './musica.service';

@Directive({
  selector: '[appMusicaZona]',
})
export class MusicaZonaDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly musica = inject(MusicaService);
  private observer?: IntersectionObserver;

  /** Solo actúa si es true (se usa en el capítulo final) */
  readonly activo = input(false, { alias: 'appMusicaZona' });

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId) || !this.activo()) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.musica.reproducirDesdeInicio(); // entra: empieza desde 0:00
          } else {
            this.musica.detener(); // sale: para y reinicia a 0
          }
        });
      },
      { threshold: 0.22 },
    );

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.musica.detener();
  }
}