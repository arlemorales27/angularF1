import { Component, inject, output } from '@angular/core';
import { WorkshopService } from '../../services/workshop.service';
import { SoundService } from '../../services/sound.service';

@Component({
  selector: 'app-resources-drawer',
  imports: [],
  template: `
    <div class="drawer-backdrop" (click)="close.emit()">
      <div class="drawer-panel" (click)="$event.stopPropagation()">
        <div class="drawer-header">
          <div class="drawer-title-group">
            <span class="drawer-icon">🧰</span>
            <div>
              <h3 class="drawer-title">Centro de Recursos</h3>
              <p class="drawer-sub">Herramientas y guías del taller</p>
            </div>
          </div>
          <button type="button" class="drawer-close-btn" (click)="close.emit()" aria-label="Cerrar menú">✕</button>
        </div>

        <div class="drawer-content">
          <!-- Team Studio Quick Card -->
          <div class="studio-quick-card" (click)="selectOption('studio')">
            <div class="quick-icon">👥</div>
            <div class="quick-info">
              <span class="quick-label">Nuestro Estudio</span>
              <span class="quick-val">{{ workshop.team().name || 'Configurar Equipo' }}</span>
              <span class="quick-sub">{{ workshop.team().members.length }} integrantes</span>
            </div>
            <span class="arrow-indicator">›</span>
          </div>

          <!-- Tools Section -->
          <div class="menu-section">
            <span class="section-title">GUÍAS DEL TALLER</span>
            
            <button type="button" class="menu-item-btn" (click)="selectOption('kit')">
              <span class="item-icon">📦</span>
              <div class="item-text">
                <span class="item-name">Kit de Materiales & Tu Reto</span>
                <span class="item-desc">Pliego bond, marcador y hojas de bloc</span>
              </div>
              <span class="arrow-indicator">›</span>
            </button>

            <button type="button" class="menu-item-btn" (click)="selectOption('cycle')">
              <span class="item-icon">🔄</span>
              <div class="item-text">
                <span class="item-name">Ciclo de Software (Sprints)</span>
                <span class="item-desc">Descubrir ➔ Diseñar ➔ Construir ➔ Probar</span>
              </div>
              <span class="arrow-indicator">›</span>
            </button>

            <button type="button" class="menu-item-btn" (click)="selectOption('poster')">
              <span class="item-icon">📐</span>
              <div class="item-text">
                <span class="item-name">Modelo del Póster</span>
                <span class="item-desc">Distribución de las 4 zonas y sello v2</span>
              </div>
              <span class="arrow-indicator">›</span>
            </button>

            <button type="button" class="menu-item-btn" (click)="selectOption('rctf')">
              <span class="item-icon">🤖</span>
              <div class="item-text">
                <span class="item-name">Fórmula de Prompt R·C·T·F</span>
                <span class="item-desc">Tú pilotas, la IA es copiloto</span>
              </div>
              <span class="arrow-indicator">›</span>
            </button>

            @if (workshop.totalXp() >= 600) {
              <button type="button" class="menu-item-btn cert-highlight" (click)="selectOption('victory')">
                <span class="item-icon">🏆</span>
                <div class="item-text">
                  <span class="item-name">Certificado de Finalización</span>
                  <span class="item-desc">¡Rango Leyenda Humboldt desbloqueado!</span>
                </div>
                <span class="arrow-indicator">›</span>
              </button>
            }
          </div>

          <!-- Settings & Actions -->
          <div class="menu-section">
            <span class="section-title">PREFERENCIAS</span>

            <div class="preference-row">
              <div class="pref-left">
                <span class="pref-icon">{{ sound.soundEnabled() ? '🔊' : '🔇' }}</span>
                <span class="pref-name">Efectos de Sonido</span>
              </div>
              <button 
                type="button" 
                class="switch-btn" 
                [class.active]="sound.soundEnabled()"
                (click)="sound.toggleSound()">
                <span class="switch-handle"></span>
              </button>
            </div>

            <button type="button" class="btn-danger-reset" (click)="confirmReset()">
              <span>🔄</span> Reiniciar Taller a 0 XP
            </button>
          </div>

          <!-- Institutional Info -->
          <div class="drawer-footer-credits">
            <p><strong>Universidad Alexander von Humboldt</strong></p>
            <p>Facilitador: Arle Morales Ortiz · Armenia, Quindío</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(4px);
      z-index: 2000;
      display: flex;
      justify-content: flex-end;
      animation: fadeIn 0.2s ease;
    }

    .drawer-panel {
      width: 85%;
      max-width: 360px;
      height: 100%;
      background: #0f1524;
      border-left: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      flex-direction: column;
      box-shadow: -10px 0 30px rgba(0, 0, 0, 0.6);
      animation: slideInRight 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .drawer-header {
      padding: 16px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(255, 255, 255, 0.02);
    }

    .drawer-title-group {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .drawer-icon {
      font-size: 24px;
    }

    .drawer-title {
      font-size: 15px;
      font-weight: 700;
      color: #ffffff;
      margin: 0;
    }

    .drawer-sub {
      font-size: 11px;
      color: #94a3b8;
      margin: 0;
    }

    .drawer-close-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.06);
      color: #cbd5e1;
      font-size: 14px;
    }

    .drawer-content {
      padding: 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
      flex: 1;
    }

    .studio-quick-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 12px;
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(6, 182, 212, 0.15));
      border: 1px solid rgba(124, 58, 237, 0.35);
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .studio-quick-card:hover {
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.3), rgba(6, 182, 212, 0.25));
    }

    .quick-icon {
      font-size: 22px;
    }

    .quick-info {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .quick-label {
      font-size: 10px;
      font-weight: 700;
      color: #c4b5fd;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .quick-val {
      font-size: 14px;
      font-weight: 700;
      color: #ffffff;
    }

    .quick-sub {
      font-size: 11px;
      color: #94a3b8;
    }

    .arrow-indicator {
      font-size: 18px;
      color: #64748b;
      font-weight: 300;
    }

    .menu-section {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .section-title {
      font-size: 10px;
      font-weight: 700;
      color: #64748b;
      letter-spacing: 0.8px;
      margin-bottom: 4px;
      padding-left: 4px;
    }

    .menu-item-btn {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
      text-align: left;
      transition: all 0.15s ease;
    }

    .menu-item-btn:hover {
      background: rgba(255, 255, 255, 0.07);
      border-color: rgba(255, 255, 255, 0.12);
    }

    .item-icon {
      font-size: 18px;
      flex-shrink: 0;
    }

    .item-text {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .item-name {
      font-size: 13px;
      font-weight: 600;
      color: #f1f5f9;
    }

    .item-desc {
      font-size: 11px;
      color: #94a3b8;
    }

    .cert-highlight {
      background: rgba(245, 158, 11, 0.1);
      border-color: rgba(245, 158, 11, 0.4);
    }

    .preference-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.06);
    }

    .pref-left {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .pref-icon {
      font-size: 16px;
    }

    .pref-name {
      font-size: 13px;
      font-weight: 500;
      color: #f1f5f9;
    }

    .switch-btn {
      width: 44px;
      height: 24px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.2);
      padding: 2px;
      position: relative;
      cursor: pointer;
      transition: background 0.2s ease;
    }

    .switch-btn.active {
      background: #10b981;
    }

    .switch-handle {
      display: block;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 1px 3px rgba(0,0,0,0.3);
      transition: transform 0.2s ease;
    }

    .switch-btn.active .switch-handle {
      transform: translateX(20px);
    }

    .btn-danger-reset {
      margin-top: 6px;
      padding: 10px;
      border-radius: 10px;
      background: rgba(244, 63, 94, 0.08);
      border: 1px solid rgba(244, 63, 94, 0.25);
      color: #fda4af;
      font-size: 12px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .btn-danger-reset:hover {
      background: rgba(244, 63, 94, 0.15);
      color: #f43f5e;
    }

    .drawer-footer-credits {
      margin-top: auto;
      padding-top: 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      font-size: 11px;
      color: #64748b;
      text-align: center;
      line-height: 1.4;
    }

    @keyframes slideInRight {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `]
})
export class ResourcesDrawerComponent {
  workshop = inject(WorkshopService);
  sound = inject(SoundService);
  close = output<void>();
  openOption = output<string>();

  selectOption(opt: string): void {
    this.sound.playClick();
    this.close.emit();
    this.openOption.emit(opt);
  }

  confirmReset(): void {
    if (confirm('¿Deseas reiniciar el taller a 0 XP y borrar los borradores?')) {
      this.workshop.resetAll();
    }
  }
}
