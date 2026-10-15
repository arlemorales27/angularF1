import { Component, inject, signal } from '@angular/core';
import { WorkshopService } from '../../services/workshop.service';
import { SoundService } from '../../services/sound.service';

@Component({
  selector: 'app-xp-hud',
  imports: [],
  template: `
    <div class="xp-strip glass-panel" (click)="toggleExpand()">
      <!-- Main Compact Row -->
      <div class="strip-main">
        <div class="rank-pill" [class]="workshop.rank().badgeClass">
          <span class="rank-emoji">{{ workshop.rank().icon }}</span>
          <span class="rank-name">{{ workshop.rank().title }}</span>
        </div>

        <div class="xp-stats">
          <div class="xp-figures">
            <span class="xp-num">{{ workshop.totalXp() }}</span>
            <span class="xp-total">/ 600 XP</span>
          </div>
          <span class="xp-percent">{{ Math.round((workshop.totalXp() / 600) * 100) }}%</span>
        </div>
      </div>

      <!-- Slim Progress Bar with Milestones -->
      <div class="bar-container">
        <div class="bar-track">
          <div 
            class="bar-fill" 
            [style.width.%]="(workshop.totalXp() / 600) * 100"></div>
          
          <!-- Notches -->
          <span class="notch" style="left: 50%" title="300 XP Aprendiz"></span>
          <span class="notch" style="left: 75%" title="450 XP Dev"></span>
        </div>
      </div>

      <!-- Quick Context Line & Expand Indicator -->
      <div class="strip-footer">
        <span class="xp-hint">
          @if (workshop.totalXp() >= 600) {
            ✨ ¡Felicidades! Eres una Leyenda del Game Dev
          } @else if (workshop.totalXp() >= 450) {
            🎯 ¡A solo {{ 600 - workshop.totalXp() }} XP de Leyenda!
          } @else if (workshop.totalXp() >= 300) {
            🚀 ¡A {{ 450 - workshop.totalXp() }} XP del rango Dev!
          } @else {
            🌱 ¡A {{ 300 - workshop.totalXp() }} XP de ser Aprendiz!
          }
        </span>
        <span class="expand-label">{{ isExpanded() ? 'Ocultar tabla ▲' : 'Ver tabla XP ▼' }}</span>
      </div>

      <!-- Collapsible Detailed XP Table from PDF -->
      @if (isExpanded()) {
        <div class="xp-details-drawer">
          <div class="xp-table-header">
            <span>Tabla de Puntos del Taller</span>
          </div>
          <div class="xp-table-grid">
            <div class="table-row">
              <span class="tbl-name">Nivel 1 · Imaginar</span>
              <span class="tbl-pts">100 XP</span>
            </div>
            <div class="table-row">
              <span class="tbl-name">Nivel 2 · Diseñar</span>
              <span class="tbl-pts">100 XP</span>
            </div>
            <div class="table-row highlight-row">
              <span class="tbl-name">Nivel 3 · Construir (Póster)</span>
              <span class="tbl-pts font-bold">200 XP</span>
            </div>
            <div class="table-row">
              <span class="tbl-name">Nivel 4 · Probar y mejorar</span>
              <span class="tbl-pts">100 XP</span>
            </div>
            <div class="table-row">
              <span class="tbl-name">Jefe Final · Galería y pitch</span>
              <span class="tbl-pts">100 XP</span>
            </div>
          </div>
          <div class="xp-rank-thresholds">
            <span class="threshold-tag">300: Aprendiz</span>
            <span class="threshold-tag">450: Dev</span>
            <span class="threshold-tag gold-tag">600: Leyenda</span>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .xp-strip {
      padding: 10px 14px;
      margin-bottom: 12px;
      background: rgba(18, 25, 40, 0.7);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-md);
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .xp-strip:hover {
      background: rgba(22, 31, 50, 0.85);
      border-color: rgba(139, 92, 246, 0.3);
    }

    .strip-main {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 8px;
    }

    .rank-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: var(--radius-full);
      font-size: 11px;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .rank-pill.rank-novato {
      border-color: rgba(148, 163, 184, 0.4);
      color: #cbd5e1;
    }

    .rank-pill.rank-aprendiz {
      background: rgba(56, 189, 248, 0.12);
      border-color: #38bdf8;
      color: #7dd3fc;
    }

    .rank-pill.rank-dev {
      background: rgba(168, 85, 247, 0.12);
      border-color: #a855f7;
      color: #d8b4fe;
    }

    .rank-pill.rank-leyenda {
      background: rgba(245, 158, 11, 0.15);
      border-color: #f59e0b;
      color: #fbbf24;
      box-shadow: 0 0 10px rgba(245, 158, 11, 0.3);
    }

    .rank-emoji {
      font-size: 13px;
    }

    .rank-name {
      letter-spacing: 0.3px;
    }

    .xp-stats {
      display: flex;
      align-items: baseline;
      gap: 8px;
    }

    .xp-figures {
      display: flex;
      align-items: baseline;
      gap: 3px;
      font-family: var(--font-display);
    }

    .xp-num {
      font-size: 18px;
      font-weight: 800;
      color: #38bdf8;
    }

    .xp-total {
      font-size: 11px;
      color: #64748b;
    }

    .xp-percent {
      font-size: 11px;
      font-weight: 700;
      color: #94a3b8;
    }

    /* Track & Notches */
    .bar-container {
      position: relative;
      margin-bottom: 6px;
    }

    .bar-track {
      height: 6px;
      background: rgba(0, 0, 0, 0.4);
      border-radius: 999px;
      overflow: hidden;
      position: relative;
    }

    .bar-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #38bdf8 0%, #8b5cf6 60%, #f59e0b 100%);
      transition: width 0.4s ease;
    }

    .notch {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: rgba(255, 255, 255, 0.25);
      pointer-events: none;
    }

    .strip-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 10px;
    }

    .xp-hint {
      color: #94a3b8;
    }

    .expand-label {
      color: #38bdf8;
      font-weight: 600;
    }

    /* Collapsible detailed drawer */
    .xp-details-drawer {
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px dashed rgba(255, 255, 255, 0.1);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .xp-table-header {
      font-size: 11px;
      font-weight: 700;
      color: #cbd5e1;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .xp-table-grid {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .table-row {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      padding: 4px 6px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.02);
      color: #94a3b8;
    }

    .highlight-row {
      background: rgba(245, 158, 11, 0.08);
      color: #fef08a;
    }

    .tbl-pts {
      font-weight: 700;
      color: #38bdf8;
    }

    .highlight-row .tbl-pts {
      color: #fbbf24;
    }

    .font-bold {
      font-weight: 800;
    }

    .xp-rank-thresholds {
      display: flex;
      gap: 6px;
      margin-top: 4px;
    }

    .threshold-tag {
      font-size: 9px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.05);
      color: #94a3b8;
    }

    .gold-tag {
      background: rgba(245, 158, 11, 0.15);
      color: #fbbf24;
      border: 1px solid rgba(245, 158, 11, 0.3);
    }
  `]
})
export class XpHudComponent {
  workshop = inject(WorkshopService);
  sound = inject(SoundService);
  isExpanded = signal<boolean>(false);
  Math = Math;

  toggleExpand(): void {
    this.sound.playClick();
    this.isExpanded.set(!this.isExpanded());
  }
}
