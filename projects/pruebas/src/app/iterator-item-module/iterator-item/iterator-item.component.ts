import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  effect,
  EffectRef,
  ElementRef,
  inject,
  OnInit,
  output,
  signal,
  untracked,
  viewChild,
  ViewChild,
} from '@angular/core';

export interface RangeIndexes {
  start: number;
  end: number;
}

@Component({
  selector: 'app-iterator-item',
  imports: [],
  templateUrl: './iterator-item.component.html',
  styleUrl: './iterator-item.component.scss',
})
export class IteratorItemComponent {
  private readonly scrollContainer =
    viewChild.required<ElementRef<HTMLElement>>('scrollContainer');

  private readonly destroyRef = inject(DestroyRef);

  onFirstPage = output<void>();
  onLastPage = output<void>();

  items = signal<{ id: string; value: string }[]>([
    { id: '1', value: 'Hello, world!' },
    { id: '2', value: 'Angular is awesome' },
    { id: '3', value: 'TypeScript rocks' },
    { id: '4', value: 'OpenAI GPT-4' },
    { id: '5', value: 'Web development' },
    { id: '6', value: '12345' },
    { id: '7', value: 'Lorem ipsum dolor' },
    { id: '8', value: 'Workspace configuration' },
    { id: '9', value: 'npm install' },
    { id: '10', value: 'GitHub repository' },
    { id: '11', value: 'Clean code' },
    { id: '12', value: 'Responsive design' },
    { id: '13', value: 'API integration' },
    { id: '14', value: 'Frontend framework' },
    { id: '15', value: 'Backend service' },
    { id: '16', value: 'Database connection' },
    { id: '17', value: 'User authentication' },
    { id: '18', value: 'Mobile first approach' },
    { id: '19', value: 'Cloud computing' },
    { id: '20', value: 'DevOps practices' },
  ]);

  responsiveMobile = signal(false);

  splitPoints = signal([2, 8, 14]);

  visiblesItems = computed(() => {
    const currentIndex = this.currentSlideIndex();
    const splitPoints = this.splitPoints();
    const allItems = this.items();

    if (this.responsiveMobile()) {
      const end = splitPoints[currentIndex];
      return allItems.slice(0, end);
    }

    const start = splitPoints[currentIndex - 1] ?? 0;
    const end = splitPoints[currentIndex] ?? allItems.length;
    return allItems.slice(start, end);
  });

  isLastSlide = computed(
    () => this.currentSlideIndex() === this.splitPoints().length - 1,
  );

  isFirstSlide = computed(() => this.currentSlideIndex() <= 0);

  constructor() {
    this.setupScrollEffect();
    this.setupPageEvents();
  }

  setupScrollEffect() {
    const scrollEffectCleanup = afterNextRender(() => {
      const scrollEffect = effect(() => {
        this.visiblesItems();
        const isMobile = untracked(() => this.responsiveMobile());
        const container = untracked(() => this.scrollContainer());

        if (!isMobile && container) {
          requestAnimationFrame(() => {
            container.nativeElement.scrollTo({ top: 0, behavior: 'smooth' });
          });
        }
      });

      this.destroyRef.onDestroy(() => scrollEffect.destroy());
    });

    this.destroyRef.onDestroy(() => scrollEffectCleanup.destroy());
  }

  setupPageEvents() {
    const destroyEffects = effect(() => {
      if (this.isLastSlide()) this.onLastPage.emit();
      if (this.isFirstSlide()) this.onFirstPage.emit();
    });

    this.destroyRef.onDestroy(() => destroyEffects.destroy());
  }

  currentSlideIndex = signal(0);
  showNextPage() {
    if (!this.isLastSlide()) this.currentSlideIndex.update((prev) => prev + 1);
  }

  showPrevPage() {
    if (!this.isFirstSlide()) this.currentSlideIndex.update((prev) => prev - 1);
  }
}
