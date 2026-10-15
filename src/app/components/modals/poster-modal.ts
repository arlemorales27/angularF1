import { Component, inject, output } from '@angular/core';
import { WorkshopService } from '../../services/workshop.service';

@Component({
  selector: 'app-poster-modal',
  imports: [],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-dialog glass-panel" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="title-with-icon">
            <span class="header-icon">📐</span>
            <div>
              <h2 class="modal-title">Entregable Oficial: El Póster</h2>
              <p class="modal-sub">Modelo arquitectónico para el pliego de papel bond</p>
            </div>
          </div>
          <button type="button" class="close-btn" (click)="close.emit()">✕</button>
        </div>

        <div class="modal-body">
          <div class="poster-blueprint">
            <!-- Simulated paper bond border -->
            <div class="bond-sheet">
              <!-- Top Header inside poster -->
              <div class="blueprint-header">
                <span class="blueprint-tag">PLIEGO DE PAPEL BOND</span>
                <span class="blueprint-team">{{ workshop.team().name || 'NOMBRE DEL ESTUDIO' }}</span>
                <button 
                  type="button" 
                  class="stamp-toggle" 
                  [class.stamped]="workshop.bugFixedStamp()"
                  (click)="workshop.toggleBugFixedStamp()"
                  title="Estampar sello v2">
                  <span class="stamp-circle">
                    <span class="stamp-v2">v2</span>
                    <span class="stamp-text">bug arreglado</span>
                  </span>
                </button>
              </div>

              <!-- 4 Quadrants Grid -->
              <div class="poster-grid">
                <!-- Zone 1 -->
                <div class="zone-card zone-1">
                  <div class="zone-header">
                    <span class="zone-badge">1</span>
                    <h4 class="zone-title">Nombre y logo</h4>
                  </div>
                  <div class="zone-body">
                    <p class="zone-highlight">Título grande + eslogan</p>
                    <p class="zone-hint">Debe leerse a 2 metros de distancia con el marcador grueso.</p>
                  </div>
                </div>

                <!-- Zone 2 -->
                <div class="zone-card zone-2">
                  <div class="zone-header">
                    <span class="zone-badge">2</span>
                    <h4 class="zone-title">Personaje y mundo</h4>
                  </div>
                  <div class="zone-body">
                    <p class="zone-highlight">¿Quién es? ¿Dónde vive?</p>
                    <p class="zone-hint">Dibujo del héroe/heroína y descripción breve de la atmósfera del juego.</p>
                  </div>
                </div>

                <!-- Zone 3 -->
                <div class="zone-card zone-3">
                  <div class="zone-header">
                    <span class="zone-badge">3</span>
                    <h4 class="zone-title">Tres reglas</h4>
                  </div>
                  <div class="zone-body">
                    <p class="zone-highlight">Ganar · Perder · Poder especial</p>
                    <p class="zone-hint">Mecánicas claras sin ambigüedades. Aquí se anota el parche v2.</p>
                  </div>
                </div>

                <!-- Zone 4 -->
                <div class="zone-card zone-4">
                  <div class="zone-header">
                    <span class="zone-badge">4</span>
                    <h4 class="zone-title">Pantalla nivel 1</h4>
                  </div>
                  <div class="zone-body">
                    <p class="zone-highlight">Lo que ve el jugador</p>
                    <p class="zone-hint">Boceto grande con interfaz (vidas, mapa, enemigos, coleccionables).</p>
                  </div>
                </div>
              </div>

              <!-- Footer with Star Prompt inside poster -->
              <div class="blueprint-footer">
                <span class="star-icon">★</span>
                <div class="star-prompt-content">
                  <span class="star-label">Prompt estrella (el mejor prompt que usaron con la IA):</span>
                  <p class="star-val">
                    {{ workshop.team().starPrompt || 'Escríbanlo aquí en la esquina inferior del pliego con el marcador.' }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Physical Evidence Instructions -->
          <div class="evidence-reminder">
            <span class="reminder-pin">📌</span>
            <div class="reminder-text">
              <strong>Importante para la calificación:</strong> Peguen las <strong>2 hojas de bloc atrás del póster</strong>: son la evidencia del proceso de ideación y diseño.
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-primary" (click)="close.emit()">Listo, a dibujar</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.75);
      backdrop-filter: blur(6px);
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
      background: #0d1424;
      border: 1px solid rgba(245, 158, 11, 0.3);
      padding: 20px;
      border-radius: var(--radius-lg);
      display: flex;
      flex-direction: column;
      gap: 16px;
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
      color: var(--text-main);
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

    .poster-blueprint {
      background: #1e293b;
      padding: 8px;
      border-radius: var(--radius-md);
      border: 2px dashed rgba(255, 255, 255, 0.2);
    }

    .bond-sheet {
      background: #f8fafc;
      color: #0f172a;
      border-radius: 8px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
    }

    .blueprint-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2px solid #cbd5e1;
      padding-bottom: 8px;
      position: relative;
    }

    .blueprint-tag {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.5px;
      color: #64748b;
    }

    .blueprint-team {
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 13px;
      color: #1e293b;
      text-transform: uppercase;
    }

    /* Sello v2 stamp */
    .stamp-toggle {
      position: absolute;
      right: 0;
      top: -6px;
      background: none;
      border: none;
      cursor: pointer;
      opacity: 0.35;
      transition: all 0.2s ease;
    }

    .stamp-toggle.stamped {
      opacity: 1;
      transform: rotate(-10deg) scale(1.05);
    }

    .stamp-circle {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 2px dashed #dc2626;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: rgba(220, 38, 38, 0.08);
      color: #dc2626;
    }

    .stamp-v2 {
      font-size: 12px;
      font-weight: 900;
      line-height: 1;
    }

    .stamp-text {
      font-size: 7px;
      font-weight: 800;
      text-transform: uppercase;
      line-height: 1;
    }

    .poster-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .zone-card {
      border: 2px solid #e2e8f0;
      border-radius: 6px;
      padding: 10px;
      background: #ffffff;
      min-height: 100px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .zone-header {
      display: flex;
      align-items: center;
      gap: 6px;
      border-bottom: 1px solid #f1f5f9;
      padding-bottom: 4px;
    }

    .zone-badge {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #0f172a;
      color: #ffffff;
      font-size: 10px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .zone-title {
      font-size: 12px;
      font-weight: 800;
      color: #0f172a;
    }

    .zone-highlight {
      font-size: 11px;
      font-weight: 700;
      color: #2563eb;
    }

    .zone-hint {
      font-size: 10px;
      color: #64748b;
      line-height: 1.3;
    }

    .blueprint-footer {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      border: 1px dashed #cbd5e1;
      padding: 6px 10px;
      border-radius: 6px;
      background: #f8fafc;
    }

    .star-icon {
      font-size: 14px;
      color: #f59e0b;
      font-weight: 900;
    }

    .star-prompt-content {
      font-size: 10px;
      line-height: 1.3;
    }

    .star-label {
      font-weight: 700;
      color: #334155;
    }

    .star-val {
      color: #0284c7;
      font-style: italic;
    }

    .evidence-reminder {
      display: flex;
      gap: 10px;
      background: rgba(245, 158, 11, 0.1);
      border: 1px solid rgba(245, 158, 11, 0.3);
      padding: 12px;
      border-radius: var(--radius-sm);
      font-size: 12px;
      color: #fef08a;
    }

    .reminder-pin {
      font-size: 18px;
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
      box-shadow: 0 4px 14px var(--violet-glow);
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.98); }
      to { opacity: 1; transform: scale(1); }
    }
  `]
})
export class PosterModalComponent {
  workshop = inject(WorkshopService);
  close = output<void>();
}
