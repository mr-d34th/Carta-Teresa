import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class MusicaService {
  private readonly platformId = inject(PLATFORM_ID);
  private audio?: HTMLAudioElement;

  /** true mientras la canción está sonando */
  readonly sonando = signal(false);

  private get el(): HTMLAudioElement | undefined {
    if (!isPlatformBrowser(this.platformId)) return undefined;
    if (!this.audio) {
      this.audio = new Audio('audio/back-to-friends.mp3');
      this.audio.loop = true;
      this.audio.volume = 0.85;
      this.audio.preload = 'auto';
    }
    return this.audio;
  }

  /** Se llama dentro de un clic (botón Continuar) para desbloquear el audio en móviles */
  preparar(): void {
    const a = this.el;
    if (!a) return;
    a.muted = true;
    a.play()
      .then(() => {
        if (!this.sonando()) {
          a.pause();
          a.currentTime = 0;
        }
        a.muted = false;
      })
      .catch(() => {
        a.muted = false;
      });
  }

  reproducirDesdeInicio(): void {
    const a = this.el;
    if (!a) return;
    a.muted = false;
    a.currentTime = 0;
    a.play()
      .then(() => this.sonando.set(true))
      .catch(() => this.sonando.set(false));
  }

  detener(): void {
    const a = this.el;
    if (!a) return;
    a.pause();
    a.currentTime = 0;
    this.sonando.set(false);
  }

  alternar(): void {
    this.sonando() ? this.detener() : this.reproducirDesdeInicio();
  }
}