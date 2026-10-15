import { Component, inject, signal, OnInit } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { XpHudComponent } from './components/xp-hud/xp-hud';
import { TimelineStepperComponent } from './components/timeline-stepper/timeline-stepper';
import { LevelViewComponent } from './components/level-view/level-view';
import { ResourcesDrawerComponent } from './components/resources-drawer/resources-drawer';
import { StudioModalComponent } from './components/modals/studio-modal';
import { KitModalComponent } from './components/modals/kit-modal';
import { CycleModalComponent } from './components/modals/cycle-modal';
import { PosterModalComponent } from './components/modals/poster-modal';
import { RctfModalComponent } from './components/modals/rctf-modal';
import { VictoryModalComponent } from './components/modals/victory-modal';
import { WorkshopService } from './services/workshop.service';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    XpHudComponent,
    TimelineStepperComponent,
    LevelViewComponent,
    ResourcesDrawerComponent,
    StudioModalComponent,
    KitModalComponent,
    CycleModalComponent,
    PosterModalComponent,
    RctfModalComponent,
    VictoryModalComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  workshop = inject(WorkshopService);

  readonly activeModal = signal<string | null>(null);
  readonly isDrawerOpen = signal<boolean>(false);
  readonly canInstallPwa = signal<boolean>(false);
  private deferredPrompt: BeforeInstallPromptEvent | null = null;

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeinstallprompt', (e: Event) => {
        e.preventDefault();
        this.deferredPrompt = e as BeforeInstallPromptEvent;
        this.canInstallPwa.set(true);
      });

      window.addEventListener('appinstalled', () => {
        this.canInstallPwa.set(false);
        this.deferredPrompt = null;
      });
    }
  }

  openDrawer(): void {
    this.isDrawerOpen.set(true);
  }

  closeDrawer(): void {
    this.isDrawerOpen.set(false);
  }

  openModal(modalId: string): void {
    this.activeModal.set(modalId);
  }

  closeModal(): void {
    this.activeModal.set(null);
  }

  async installPwa(): Promise<void> {
    if (!this.deferredPrompt) return;
    this.deferredPrompt.prompt();
    const { outcome } = await this.deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      this.canInstallPwa.set(false);
    }
    this.deferredPrompt = null;
  }
}
