import { Component, inject } from '@angular/core';
import { WorkshopService } from '../../services/workshop.service';

@Component({
  selector: 'app-timeline-stepper',
  imports: [],
  template: `
    <nav class="stepper-nav" aria-label="Navegación de niveles">
      <div class="stepper-scroller">
        @for (lvl of workshop.levels(); track lvl.id) {
          <button 
            type="button" 
            class="stepper-tab"
            [class.active]="workshop.currentLevelIndex() === $index"
            [class.completed]="lvl.completed"
            (click)="workshop.selectLevel($index)"
            [attr.aria-current]="workshop.currentLevelIndex() === $index ? 'step' : null">
            
            <span class="tab-badge">
              @if (lvl.completed) {
                <span class="check-icon">✓</span>
              } @else {
                <span class="num-icon">{{ lvl.id === 5 ? '★' : lvl.numberStr }}</span>
              }
            </span>

            <span class="tab-label">{{ lvl.name }}</span>
            <span class="tab-time">{{ lvl.durationMinutes }}m</span>
          </button>
        }
      </div>
    </nav>
  `,
  styles: [`
    .stepper-nav {
      margin-bottom: 12px;
      overflow-x: auto;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      padding: 2px 0 6px 0;
    }

    .stepper-nav::-webkit-scrollbar {
      display: none;
    }

    .stepper-scroller {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 2px;
      min-width: max-content;
    }

    .stepper-tab {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      min-height: 44px;
      border-radius: var(--radius-full);
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #94a3b8;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .stepper-tab:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #f1f5f9;
    }

    .stepper-tab.active {
      background: #1e293b;
      border-color: #38bdf8;
      color: #ffffff;
      box-shadow: 0 2px 10px rgba(56, 189, 248, 0.25);
    }

    .stepper-tab.completed {
      border-color: rgba(16, 185, 129, 0.4);
    }

    .stepper-tab.completed.active {
      border-color: #10b981;
      box-shadow: 0 2px 10px rgba(16, 185, 129, 0.25);
    }

    .tab-badge {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: 800;
    }

    .stepper-tab.active .tab-badge {
      background: #38bdf8;
      color: #0f172a;
    }

    .stepper-tab.completed .tab-badge {
      background: #10b981;
      color: #ffffff;
    }

    .check-icon {
      font-size: 11px;
    }

    .tab-label {
      letter-spacing: 0.2px;
    }

    .tab-time {
      font-size: 10px;
      color: #64748b;
      font-weight: 500;
    }

    .stepper-tab.active .tab-time {
      color: #93c5fd;
    }
  `]
})
export class TimelineStepperComponent {
  workshop = inject(WorkshopService);
}
