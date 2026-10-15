import { Component, output } from '@angular/core';

@Component({
  selector: 'app-cycle-modal',
  imports: [],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-dialog glass-panel" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="title-with-icon">
            <span class="header-icon">🔄</span>
            <div>
              <h2 class="modal-title">Así se Crea Software Hoy</h2>
              <p class="modal-sub">En ciclos iterativos (sprints) de alta agilidad</p>
            </div>
          </div>
          <button type="button" class="close-btn" (click)="close.emit()">✕</button>
        </div>

        <div class="modal-body">
          <div class="intro-alert">
            <p>
              En la ingeniería de software profesional no se escribe código a ciegas. Los mejores equipos del mundo (Google, Epic Games, Riot) trabajan en <strong>sprints</strong> con la IA como aliada. En este taller lo vivirás en <strong>4 niveles + 1 jefe final</strong>:
            </p>
          </div>

          <div class="cycle-timeline">
            <!-- Phase 1 -->
            <div class="cycle-step step-1">
              <div class="step-num-col">
                <span class="step-circle">1</span>
                <span class="step-track"></span>
              </div>
              <div class="step-content">
                <div class="step-header">
                  <span class="step-title">Descubrir</span>
                  <span class="step-level-tag">Nivel 1 · Imaginar</span>
                </div>
                <p class="step-question">¿Qué y para quién?</p>
                <p class="step-desc">Identificar necesidades, usuarios objetivo y cruzar pasiones con problemas del mundo real.</p>
              </div>
            </div>

            <!-- Phase 2 -->
            <div class="cycle-step step-2">
              <div class="step-num-col">
                <span class="step-circle">2</span>
                <span class="step-track"></span>
              </div>
              <div class="step-content">
                <div class="step-header">
                  <span class="step-title">Requisitos</span>
                  <span class="step-level-tag">Nivel 2 · Diseñar</span>
                </div>
                <p class="step-question">¿Qué debe hacer?</p>
                <p class="step-desc">Historias de usuario ("Como jugador quiero... para..."), alcances y límites del sistema.</p>
              </div>
            </div>

            <!-- Phase 3 -->
            <div class="cycle-step step-3">
              <div class="step-num-col">
                <span class="step-circle">3</span>
                <span class="step-track"></span>
              </div>
              <div class="step-content">
                <div class="step-header">
                  <span class="step-title">Diseñar</span>
                  <span class="step-level-tag">Nivel 2 · Diseñar</span>
                </div>
                <p class="step-question">¿Cómo funcionará?</p>
                <p class="step-desc">Reglas mecánicas (ganar, perder, poder especial), lógica matemática y wireframes de pantalla.</p>
              </div>
            </div>

            <!-- Phase 4 -->
            <div class="cycle-step step-4">
              <div class="step-num-col">
                <span class="step-circle">4</span>
                <span class="step-track"></span>
              </div>
              <div class="step-content">
                <div class="step-header">
                  <span class="step-title">Construir</span>
                  <span class="step-level-tag">Nivel 3 · Construir</span>
                </div>
                <p class="step-question">Hacer el prototipo</p>
                <p class="step-desc">Plasmar en el póster el MVP (Producto Mínimo Viable): logotipo, narrativa, reglas y pantalla jugable.</p>
              </div>
            </div>

            <!-- Phase 5 -->
            <div class="cycle-step step-5">
              <div class="step-num-col">
                <span class="step-circle">5</span>
                <span class="step-track"></span>
              </div>
              <div class="step-content">
                <div class="step-header">
                  <span class="step-title">Probar</span>
                  <span class="step-level-tag">Nivel 4 · Probar y mejorar</span>
                </div>
                <p class="step-question">Buscar bugs</p>
                <p class="step-desc">Playtesting con usuarios reales: detectar elementos confusos, injustos, rotos o aburridos.</p>
              </div>
            </div>

            <!-- Phase 6 -->
            <div class="cycle-step step-6">
              <div class="step-num-col">
                <span class="step-circle">6</span>
              </div>
              <div class="step-content">
                <div class="step-header">
                  <span class="step-title">Iterar y entregar</span>
                  <span class="step-level-tag boss-tag">Jefe Final · Galería & Pitch</span>
                </div>
                <p class="step-question">Mejorar y lanzar v2</p>
                <p class="step-desc">Aplicar el parche v2, defender el producto en un pitch de 30 segundos y recibir feedback del mercado.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-primary" (click)="close.emit()">Continuar Sprint</button>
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
      max-width: 540px;
      max-height: 90vh;
      overflow-y: auto;
      background: #0d1424;
      border: 1px solid rgba(139, 92, 246, 0.3);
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

    .intro-alert {
      background: rgba(255, 255, 255, 0.03);
      border-left: 3px solid var(--cyan);
      padding: 10px 14px;
      font-size: 13px;
      line-height: 1.5;
      color: var(--text-dim);
    }

    .cycle-timeline {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .cycle-step {
      display: flex;
      gap: 14px;
    }

    .step-num-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 28px;
      flex-shrink: 0;
    }

    .step-circle {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #1e293b;
      border: 2px solid var(--violet);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 12px;
      color: #ffffff;
      box-shadow: 0 0 10px var(--violet-glow);
    }

    .step-track {
      flex: 1;
      width: 2px;
      background: rgba(255, 255, 255, 0.1);
      margin: 4px 0;
      min-height: 28px;
    }

    .step-content {
      flex: 1;
      padding-bottom: 14px;
    }

    .step-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 2px;
    }

    .step-title {
      font-family: var(--font-display);
      font-size: 14px;
      font-weight: 700;
      color: var(--text-main);
    }

    .step-level-tag {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(56, 189, 248, 0.12);
      color: #38bdf8;
      border: 1px solid rgba(56, 189, 248, 0.3);
    }

    .boss-tag {
      background: rgba(244, 63, 94, 0.15);
      color: #fb7185;
      border-color: rgba(244, 63, 94, 0.4);
    }

    .step-question {
      font-size: 12px;
      font-weight: 600;
      color: #f59e0b;
      margin-bottom: 2px;
    }

    .step-desc {
      font-size: 11px;
      color: var(--text-muted);
      line-height: 1.4;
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
export class CycleModalComponent {
  close = output<void>();
}
