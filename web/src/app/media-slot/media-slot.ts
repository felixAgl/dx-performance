import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const VIDEO_EXT = /\.(mp4|webm|mov)(\?.*)?$/i;

/**
 * Reusable media placeholder. With an empty `src` it renders the dashed
 * placeholder showing `label`; otherwise an <img> or a looping muted <video>.
 */
@Component({
  selector: 'app-media-slot',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-filled]': '!!src()', '[class.is-chip]': 'chip()' },
  template: `
    @if (!src()) {
      <div class="ph" [class.ph-chip]="chip()" role="img" [attr.aria-label]="label()">
        @switch (icon()) {
          @case ('play') {
            <svg [attr.width]="chip() ? 18 : 30" [attr.height]="chip() ? 18 : 30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>
          }
          @case ('image') {
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="1"></rect><circle cx="9" cy="9" r="2"></circle><path d="M21 15l-5-5L5 21"></path></svg>
          }
        }
        <span class="ph-label">{{ label() }}</span>
      </div>
    } @else if (isVideo()) {
      <video [src]="src()" autoplay muted loop playsinline preload="metadata" [attr.aria-label]="alt()"></video>
    } @else {
      <img [src]="src()" [alt]="alt()" loading="lazy" />
    }
  `,
  styles: `
    :host { display: block; }
    :host(.is-chip:not(.is-filled)) { align-self: flex-start; max-width: 100%; }
    .ph {
      width: 100%; height: 100%; min-height: inherit; box-sizing: border-box;
      border: 1px dashed rgba(255, 255, 255, 0.35);
      background: repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0 12px, rgba(255, 255, 255, 0.06) 12px 24px);
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
      color: rgba(255, 255, 255, 0.75);
      font: 500 12px/1.4 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase;
      text-align: center; padding: 16px;
    }
    .ph-chip { flex-direction: row; padding: 12px 18px; width: auto; height: auto; text-align: left; }
    img, video { display: block; width: 100%; height: 100%; min-height: inherit; object-fit: cover; }
  `,
})
export class MediaSlot {
  /** Image or video URL. Empty shows the placeholder. */
  readonly src = input('');
  /** Placeholder text, e.g. "Placeholder · foto antes". */
  readonly label = input('Placeholder');
  /** Alt text for the real media. */
  readonly alt = input('');
  readonly icon = input<'none' | 'play' | 'image'>('none');
  /** Compact inline chip instead of a full box. */
  readonly chip = input(false);

  protected readonly isVideo = computed(() => VIDEO_EXT.test(this.src()));
}
