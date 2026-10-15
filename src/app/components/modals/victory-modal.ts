import { Component, inject, output } from '@angular/core';
import { WorkshopService } from '../../services/workshop.service';
import { ConfettiService } from '../../services/confetti.service';
import { SoundService } from '../../services/sound.service';

@Component({
  selector: 'app-victory-modal',
  imports: [],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-dialog glass-panel" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="title-with-icon">
            <span class="header-icon">🏆</span>
            <div>
              <h2 class="modal-title">¡Misión Cumplida!</h2>
              <p class="modal-sub">Certificado Oficial de Ingeniería de Software</p>
            </div>
          </div>
          <button type="button" class="close-btn" (click)="close.emit()">✕</button>
        </div>

        <div class="modal-body">
          <div class="certificate-frame">
            <div class="certificate-content">
              <div class="cert-header">
                <span class="uni-seal">🏛️</span>
                <span class="cert-uni">UNIVERSIDAD EMPRESARIAL ALEXANDER VON HUMBOLDT</span>
                <span class="cert-city">Armenia, Quindío · Colombia</span>
              </div>

              <div class="cert-badge-row">
                <span class="cert-tier-badge">RANGO: {{ workshop.rank().title.toUpperCase() }}</span>
                <span class="cert-xp-badge">600 / 600 XP</span>
              </div>

              <div class="cert-title-block">
                <span class="cert-awarded">Se certifica con orgullo que el estudio:</span>
                <h3 class="cert-team-name">{{ workshop.team().name || 'ESTUDIO DE GAMEDEV' }}</h3>
                <span class="cert-lead">integrado por:</span>
                <p class="cert-members">
                  {{ workshop.team().members.join('  ·  ') }}
                </p>
              </div>

              <p class="cert-text">
                Ha completado satisfactoriamente los 4 niveles y el Jefe Final del taller 
                <strong>"Game Dev en Papel"</strong>, dominando el ciclo de la ingeniería de software,
                la arquitectura de producto, testing con usuarios y el uso de Inteligencia Artificial como copiloto.
              </p>

              <div class="cert-signatures">
                <div class="sig-block">
                  <span class="sig-line"></span>
                  <strong class="sig-name">Arle Morales Ortiz</strong>
                  <span class="sig-role">Facilitador del Taller</span>
                  <span class="sig-dept">Ingeniería de Software</span>
                </div>
                <div class="sig-block">
                  <span class="sig-seal">★ V2 APROBADO ★</span>
                  <span class="sig-role">Evidencia en Papel Bond</span>
                </div>
              </div>
            </div>
          </div>

          <div class="victory-actions">
            <button type="button" class="btn-celebrate animate-glow" (click)="celebrateAgain()">
              <span>🎉</span> ¡Lanzar Más Confeti!
            </button>
            <button type="button" class="btn-share" (click)="shareOrCopy()">
              <span>📸</span> Tomar Captura de Pantalla
            </button>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-primary" (click)="close.emit()">Cerrar</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(8px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      animation: fadeIn 0.2s ease;
    }

    .modal-dialog {
      width: 100%;
      max-width: 580px;
      max-height: 90vh;
      overflow-y: auto;
      background: #0f1628;
      border: 1px solid rgba(245, 158, 11, 0.4);
      padding: 20px;
      border-radius: var(--radius-lg);
      display: flex;
      flex-direction: column;
      gap: 16px;
      box-shadow: 0 0 35px rgba(245, 158, 11, 0.2);
    }

    .modal-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      border-bottom: 1px solid var(--border-subtle);
      padding-bottom: 12px;
    }

    .title-with-icon {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .header-icon {
      font-size: 28px;
    }

    .modal-title {
      font-family: var(--font-display);
      font-size: 18px;
      font-weight: 700;
      color: #fbbf24;
    }

    .modal-sub {
      font-size: 12px;
      color: var(--text-muted);
    }

    .close-btn {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.05);
      color: var(--text-muted);
      font-size: 14px;
    }

    /* Certificate Paper */
    .certificate-frame {
      background: linear-gradient(135deg, #fefce8 0%, #fffbeb 50%, #fef3c7 100%);
      color: #0f172a;
      padding: 8px;
      border-radius: 8px;
      border: 3px double #b45309;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    }

    .certificate-content {
      border: 1px solid rgba(180, 83, 9, 0.3);
      padding: 16px;
      border-radius: 6px;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .cert-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    }

    .uni-seal {
      font-size: 28px;
    }

    .cert-uni {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.5px;
      color: #78350f;
    }

    .cert-city {
      font-size: 10px;
      color: #92400e;
    }

    .cert-badge-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .cert-tier-badge {
      background: #b45309;
      color: #ffffff;
      font-weight: 900;
      font-size: 10px;
      padding: 3px 10px;
      border-radius: 999px;
      letter-spacing: 0.5px;
    }

    .cert-xp-badge {
      background: #0284c7;
      color: #ffffff;
      font-weight: 900;
      font-size: 10px;
      padding: 3px 10px;
      border-radius: 999px;
    }

    .cert-title-block {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .cert-awarded {
      font-size: 11px;
      font-style: italic;
      color: #451a03;
    }

    .cert-team-name {
      font-family: var(--font-display);
      font-size: 22px;
      font-weight: 900;
      color: #78350f;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .cert-lead {
      font-size: 11px;
      color: #92400e;
    }

    .cert-members {
      font-size: 12px;
      font-weight: 700;
      color: #1e293b;
    }

    .cert-text {
      font-size: 11px;
      line-height: 1.4;
      color: #334155;
    }

    .cert-signatures {
      display: flex;
      justify-content: space-around;
      align-items: flex-end;
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px dashed rgba(180, 83, 9, 0.4);
    }

    .sig-block {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .sig-line {
      width: 100px;
      height: 1px;
      background: #78350f;
      margin-bottom: 4px;
    }

    .sig-name {
      font-size: 11px;
      color: #1e293b;
    }

    .sig-role {
      font-size: 9px;
      color: #78350f;
      font-weight: 600;
    }

    .sig-dept {
      font-size: 8px;
      color: #92400e;
    }

    .sig-seal {
      font-family: var(--font-display);
      font-size: 11px;
      font-weight: 900;
      color: #dc2626;
      border: 1px dashed #dc2626;
      padding: 3px 8px;
      border-radius: 4px;
      transform: rotate(-3deg);
    }

    .victory-actions {
      display: flex;
      gap: 8px;
      justify-content: center;
    }

    .btn-celebrate {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: #ffffff;
      font-weight: 700;
      font-size: 12px;
      padding: 8px 16px;
      border-radius: var(--radius-md);
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
    }

    .btn-share {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid var(--border-subtle);
      color: var(--text-main);
      font-weight: 600;
      font-size: 12px;
      padding: 8px 14px;
      border-radius: var(--radius-md);
    }

    .modal-footer {
      border-top: 1px solid var(--border-subtle);
      padding-top: 12px;
      display: flex;
      justify-content: flex-end;
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--violet), var(--violet-dark));
      color: #ffffff;
      font-weight: 700;
      padding: 10px 20px;
      border-radius: var(--radius-md);
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.98); }
      to { opacity: 1; transform: scale(1); }
    }
  `]
})
export class VictoryModalComponent {
  workshop = inject(WorkshopService);
  confetti = inject(ConfettiService);
  sound = inject(SoundService);
  close = output<void>();

  celebrateAgain(): void {
    this.sound.playLevelUp();
    this.confetti.triggerGrandCelebration();
  }

  shareOrCopy(): void {
    this.sound.playClick();
    alert('¡Toma una captura de pantalla a este certificado para guardarlo en la galería de tu celular o compartirlo con tu equipo y facilitador!');
  }
}
