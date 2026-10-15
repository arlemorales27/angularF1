import { Component, inject, output } from '@angular/core';
import { WorkshopService } from '../../services/workshop.service';
import { SoundService } from '../../services/sound.service';

@Component({
  selector: 'app-header',
  imports: [],
  template: `
    <header class="app-navbar glass-panel">
      <!-- Left: Logo & Workshop Identity -->
      <div class="brand-group">
        <div class="brand-badge">
          <span class="game-icon">🎮</span>
          <div class="brand-titles">
            <h1 class="brand-name">Game Dev <span class="brand-dim">en Papel</span></h1>
            <span class="brand-sub">Uni. Alexander von Humboldt</span>
          </div>
        </div>
      </div>

      <!-- Right: Team Quick Button & Resources Menu -->
      <div class="nav-actions">
        <!-- Team Studio Badge -->
        <button 
          type="button" 
          class="team-chip-btn" 
          (click)="openModal.emit('studio')"
          title="Editar información del estudio">
          <span class="chip-avatar">👥</span>
          <span class="chip-name">{{ workshop.team().name || 'Estudio' }}</span>
        </button>

        <!-- Menu / Resources Drawer Button -->
        <button 
          type="button" 
          class="menu-trigger-btn" 
          (click)="openDrawer.emit()"
          aria-label="Abrir menú de recursos">
          <span class="menu-lines">☰</span>
          <span class="menu-label">Recursos</span>
        </button>
      </div>
    </header>
  `,
  styles: [`
    .app-navbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 14px;
      margin-bottom: 10px;
      background: rgba(14, 20, 32, 0.9);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-md);
      position: sticky;
      top: var(--sat);
      z-index: 100;
    }

    .brand-group {
      display: flex;
      align-items: center;
    }

    .brand-badge {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .game-icon {
      font-size: 22px;
      line-height: 1;
    }

    .brand-titles {
      display: flex;
      flex-direction: column;
    }

    .brand-name {
      font-family: var(--font-display);
      font-size: 16px;
      font-weight: 800;
      color: #ffffff;
      line-height: 1.1;
      margin: 0;
    }

    .brand-dim {
      color: #38bdf8;
      font-weight: 600;
    }

    .brand-sub {
      font-size: 10px;
      color: #94a3b8;
      font-weight: 500;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .team-chip-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      border-radius: var(--radius-full);
      background: rgba(124, 58, 237, 0.15);
      border: 1px solid rgba(124, 58, 237, 0.35);
      color: #c4b5fd;
      font-size: 11px;
      font-weight: 600;
      max-width: 120px;
      transition: all 0.2s ease;
    }

    .team-chip-btn:hover {
      background: rgba(124, 58, 237, 0.25);
    }

    .chip-avatar {
      font-size: 12px;
    }

    .chip-name {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .menu-trigger-btn {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 6px 12px;
      border-radius: var(--radius-full);
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #f8fafc;
      font-size: 12px;
      font-weight: 700;
      min-height: 34px;
      transition: all 0.2s ease;
    }

    .menu-trigger-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: #38bdf8;
    }

    .menu-lines {
      font-size: 14px;
      line-height: 1;
    }

    .menu-label {
      font-size: 11px;
      letter-spacing: 0.3px;
    }

    @media (max-width: 360px) {
      .team-chip-btn {
        display: none;
      }
    }
  `]
})
export class HeaderComponent {
  workshop = inject(WorkshopService);
  sound = inject(SoundService);
  openModal = output<string>();
  openDrawer = output<void>();
}
