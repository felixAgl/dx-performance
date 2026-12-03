import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SITE } from './content/site.content';
import { MediaSlot } from './media-slot/media-slot';
import { Reveal } from './lib/reveal.directive';
import { activePlans } from './lib/plans';
import { buildIntroMessage, buildPlanMessage, buildWhatsAppUrl } from './lib/whatsapp';

// ponytail: Instagram DM until the client sends a WhatsApp number.
const DM_URL = `https://ig.me/m/${SITE.instagramHandle}`;

@Component({
  selector: 'app-root',
  imports: [MediaSlot, Reveal],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly site = SITE;
  protected readonly plans = activePlans(SITE.plans.items);
  protected readonly year = new Date().getFullYear();

  protected readonly goalId = signal<string>(SITE.discover.defaultGoalId);
  protected readonly levelId = signal<string>(SITE.discover.defaultLevelId);
  protected readonly name = signal('');

  private readonly goal = computed(
    () => SITE.discover.goals.find((g) => g.id === this.goalId()) ?? SITE.discover.goals[0],
  );
  private readonly level = computed(
    () => SITE.discover.levels.find((l) => l.id === this.levelId()) ?? SITE.discover.levels[0],
  );

  /** Message previewed in section 01 and sent through WhatsApp. */
  protected readonly introMessage = computed(() =>
    buildIntroMessage({
      goalPhrase: this.goal().phrase,
      levelPhrase: this.level().phrase,
      name: this.name(),
    }),
  );
  protected readonly introUrl = computed(() => buildWhatsAppUrl(SITE.whatsappNumber, this.introMessage(), DM_URL));
  protected readonly greetingUrl = buildWhatsAppUrl(SITE.whatsappNumber, SITE.greeting, DM_URL);

  protected readonly instagramLabel = SITE.instagramHandle
    ? `Instagram @${SITE.instagramHandle}`
    : 'Instagram [@USUARIO]';
  protected readonly instagramUrl = `https://instagram.com/${SITE.instagramHandle}`;

  protected planUrl(planName: string): string {
    return buildWhatsAppUrl(SITE.whatsappNumber, buildPlanMessage(planName), DM_URL);
  }

  protected onName(event: Event): void {
    this.name.set((event.target as HTMLInputElement).value);
  }
}
