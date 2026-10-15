import { Component, output } from '@angular/core';

@Component({
  selector: 'app-kit-modal',
  imports: [],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-dialog glass-panel" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="title-with-icon">
            <span class="header-icon">📦</span>
            <div>
              <h2 class="modal-title">Kit por Equipo & Tu Reto</h2>
              <p class="modal-sub">Materiales y misión oficial del taller (90 minutos)</p>
            </div>
          </div>
          <button type="button" class="close-btn" (click)="close.emit()">✕</button>
        </div>

        <div class="modal-body">
          <!-- Tu Reto Card -->
          <div class="challenge-card">
            <div class="challenge-badge">🎯 TU RETO PRINCIPAL</div>
            <p class="challenge-text">
              Inventen un <strong>videojuego 100% original</strong> (mundo, personaje y reglas propios) y entréguenlo en un <strong>póster físico</strong>, siguiendo con rigor el ciclo moderno de la ingeniería de software y usando la <strong>IA como copiloto</strong>.
            </p>
          </div>

          <!-- Kit por equipo -->
          <div class="kit-section">
            <h3 class="section-heading">Kit Físico por Equipo (3 o 4 personas)</h3>
            <div class="kit-grid">
              <div class="kit-item">
                <span class="kit-icon">📄</span>
                <div class="kit-item-content">
                  <span class="kit-qty">1 pliego</span>
                  <span class="kit-name">Papel Bond</span>
                  <span class="kit-desc">El Póster final de entrega (v1 + v2)</span>
                </div>
              </div>

              <div class="kit-item">
                <span class="kit-icon">🖊️</span>
                <div class="kit-item-content">
                  <span class="kit-qty">1 marcador</span>
                  <span class="kit-name">Marcador</span>
                  <span class="kit-desc">Dibujar títulos grandes, reglas y pantalla</span>
                </div>
              </div>

              <div class="kit-item">
                <span class="kit-icon">📝</span>
                <div class="kit-item-content">
                  <span class="kit-qty">2 hojas</span>
                  <span class="kit-name">Bloc de Notas</span>
                  <span class="kit-desc">Hoja 1 (Ideas) y Hoja 2 (Diseño y reglas)</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Crucial Rule from PDF -->
          <div class="evidence-box">
            <span class="evidence-icon">📌</span>
            <div class="evidence-text">
              <strong>Regla de entrega:</strong> Peguen las <strong>2 hojas de bloc atrás del póster</strong>: son la evidencia oficial del proceso de descubrimiento e ingeniería de requisitos.
            </div>
          </div>

          <!-- Institutional Info -->
          <div class="info-footer-grid">
            <div class="info-col">
              <span class="info-label">Institución</span>
              <span class="info-val">Universidad Alexander von Humboldt</span>
              <span class="info-sub">Armenia, Quindío</span>
            </div>
            <div class="info-col">
              <span class="info-label">Facilitador</span>
              <span class="info-val">Arle Morales Ortiz</span>
              <span class="info-sub">Ingeniería de Software</span>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-primary" (click)="close.emit()">¡Entendido!</button>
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
      max-width: 520px;
      max-height: 90vh;
      overflow-y: auto;
      background: #0f1626;
      border: 1px solid rgba(56, 189, 248, 0.3);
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

    .challenge-card {
      background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(6, 182, 212, 0.1));
      border: 1px solid rgba(139, 92, 246, 0.3);
      border-radius: var(--radius-md);
      padding: 14px 16px;
    }

    .challenge-badge {
      font-size: 11px;
      font-weight: 800;
      color: #38bdf8;
      letter-spacing: 0.5px;
      margin-bottom: 6px;
    }

    .challenge-text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-main);
    }

    .challenge-text strong {
      color: #f8fafc;
    }

    .kit-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .section-heading {
      font-size: 13px;
      font-weight: 700;
      color: var(--text-dim);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .kit-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }

    .kit-item {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-sm);
      padding: 12px 8px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }

    .kit-icon {
      font-size: 24px;
    }

    .kit-qty {
      font-size: 10px;
      font-weight: 800;
      color: #38bdf8;
      text-transform: uppercase;
    }

    .kit-name {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-main);
    }

    .kit-desc {
      font-size: 10px;
      color: var(--text-muted);
      line-height: 1.2;
    }

    .evidence-box {
      display: flex;
      gap: 10px;
      background: rgba(245, 158, 11, 0.08);
      border: 1px solid rgba(245, 158, 11, 0.3);
      padding: 12px;
      border-radius: var(--radius-sm);
      font-size: 12px;
      color: #fef08a;
    }

    .evidence-icon {
      font-size: 18px;
      flex-shrink: 0;
    }

    .info-footer-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      background: rgba(0, 0, 0, 0.25);
      padding: 10px 14px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-subtle);
    }

    .info-col {
      display: flex;
      flex-direction: column;
    }

    .info-label {
      font-size: 9px;
      text-transform: uppercase;
      color: var(--text-muted);
      font-weight: 700;
    }

    .info-val {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-main);
    }

    .info-sub {
      font-size: 10px;
      color: var(--cyan);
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
export class KitModalComponent {
  close = output<void>();
}
