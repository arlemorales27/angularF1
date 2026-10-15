import { Component, inject, output, signal } from '@angular/core';
import { SoundService } from '../../services/sound.service';
import { WorkshopService } from '../../services/workshop.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-rctf-modal',
  imports: [FormsModule],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-dialog glass-panel" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="title-with-icon">
            <span class="header-icon">🤖</span>
            <div>
              <h2 class="modal-title">Tú pilotas, la IA es copiloto</h2>
              <p class="modal-sub">Fórmula de Prompting Profesional: R · C · T · F</p>
            </div>
          </div>
          <button type="button" class="close-btn" (click)="close.emit()">✕</button>
        </div>

        <div class="modal-body">
          <!-- 4 Pillars Grid -->
          <div class="rctf-grid">
            <!-- R -->
            <div class="rctf-card card-r">
              <div class="letter-badge">R</div>
              <div class="card-content">
                <span class="pillar-name">Rol</span>
                <p class="pillar-example">"Actúa como creador de videojuegos senior..."</p>
                <span class="pillar-tip">Define la personalidad y el nivel de experiencia del copiloto.</span>
              </div>
            </div>

            <!-- C -->
            <div class="rctf-card card-c">
              <div class="letter-badge">C</div>
              <div class="card-content">
                <span class="pillar-name">Contexto</span>
                <p class="pillar-example">"Somos 4 estudiantes; nuestro juego es sobre..."</p>
                <span class="pillar-tip">Explica quiénes son, el público objetivo y la idea base.</span>
              </div>
            </div>

            <!-- T -->
            <div class="rctf-card card-t">
              <div class="letter-badge">T</div>
              <div class="card-content">
                <span class="pillar-name">Tarea</span>
                <p class="pillar-example">"Propón / revisa / mejora / detecta bugs en..."</p>
                <span class="pillar-tip">Verbo de acción preciso con el objetivo claro de lo que buscas.</span>
              </div>
            </div>

            <!-- F -->
            <div class="rctf-card card-f">
              <div class="letter-badge">F</div>
              <div class="card-content">
                <span class="pillar-name">Formato</span>
                <p class="pillar-example">"En 3 viñetas, máx. 8 palabras por punto..."</p>
                <span class="pillar-tip">Estructura deseada: tabla, viñetas, longitud o tono.</span>
              </div>
            </div>
          </div>

          <!-- 4 Golden Principles from PDF -->
          <div class="principles-box">
            <h4 class="principles-title">4 Reglas de Oro con la IA</h4>
            <div class="principles-list">
              <div class="principle-item">
                <span class="p-icon">💡</span>
                <span><strong>Pide ideas</strong>, no la tarea hecha.</span>
              </div>
              <div class="principle-item">
                <span class="p-icon">🔍</span>
                <span><strong>Verifica y mejora</strong> lo que te da.</span>
              </div>
              <div class="principle-item">
                <span class="p-icon">⭐</span>
                <span>Guarden su <strong>"prompt estrella"</strong>.</span>
              </div>
              <div class="principle-item">
                <span class="p-icon">🤝</span>
                <span>La <strong>idea final</strong> es siempre del equipo.</span>
              </div>
            </div>
          </div>

          <!-- Interactive RCTF Prompt Lab -->
          <div class="prompt-lab">
            <div class="lab-header">
              <span class="lab-title">🧪 Laboratorio: Construye tu Prompt Estrella</span>
              <button type="button" class="btn-preset" (click)="loadPreset()">Cargar Ejemplo</button>
            </div>

            <div class="lab-inputs">
              <div class="lab-field">
                <label><strong>R</strong> (Rol):</label>
                <input type="text" [(ngModel)]="customR" class="selectable" placeholder="Ej: Actúa como lead designer de Nintendo" />
              </div>
              <div class="lab-field">
                <label><strong>C</strong> (Contexto):</label>
                <input type="text" [(ngModel)]="customC" class="selectable" placeholder="Ej: Desarrollamos un juego para aspirantes a ingeniería" />
              </div>
              <div class="lab-field">
                <label><strong>T</strong> (Tarea):</label>
                <input type="text" [(ngModel)]="customT" class="selectable" placeholder="Ej: Sugiere 3 mecánicas innovadoras de gravedad" />
              </div>
              <div class="lab-field">
                <label><strong>F</strong> (Formato):</label>
                <input type="text" [(ngModel)]="customF" class="selectable" placeholder="Ej: Lista numerada, máximo 2 líneas por idea" />
              </div>
            </div>

            <!-- Resulting Prompt Preview -->
            <div class="lab-preview selectable">
              <div class="preview-text">
                "{{ fullGeneratedPrompt }}"
              </div>
              <button type="button" class="btn-copy-prompt" (click)="copyPrompt()">
                @if (copied()) {
                  <span>✓ ¡Copiado al Portapapeles!</span>
                } @else {
                  <span>📋 Copiar Prompt para la IA</span>
                }
              </button>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-primary" (click)="saveAsStarAndClose()">
            <span>⭐</span> Guardar como Prompt Estrella
          </button>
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
      background: #0f1628;
      border: 1px solid rgba(139, 92, 246, 0.35);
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

    .rctf-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .rctf-card {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-sm);
      padding: 10px;
      display: flex;
      gap: 10px;
    }

    .letter-badge {
      width: 28px;
      height: 28px;
      border-radius: 6px;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .card-r .letter-badge { background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid #38bdf8; }
    .card-c .letter-badge { background: rgba(168, 85, 247, 0.2); color: #c084fc; border: 1px solid #c084fc; }
    .card-t .letter-badge { background: rgba(245, 158, 11, 0.2); color: #fbbf24; border: 1px solid #fbbf24; }
    .card-f .letter-badge { background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid #34d399; }

    .card-content {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .pillar-name {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-main);
    }

    .pillar-example {
      font-size: 11px;
      color: #93c5fd;
      font-style: italic;
      line-height: 1.3;
    }

    .pillar-tip {
      font-size: 9px;
      color: var(--text-muted);
    }

    .principles-box {
      background: rgba(139, 92, 246, 0.08);
      border: 1px solid rgba(139, 92, 246, 0.25);
      border-radius: var(--radius-sm);
      padding: 12px;
    }

    .principles-title {
      font-size: 12px;
      font-weight: 700;
      color: #c4b5fd;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .principles-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .principle-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: var(--text-dim);
    }

    .p-icon {
      font-size: 14px;
    }

    /* Lab */
    .prompt-lab {
      background: rgba(0, 0, 0, 0.3);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .lab-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .lab-title {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-main);
    }

    .btn-preset {
      font-size: 10px;
      color: var(--cyan);
      background: rgba(6, 182, 212, 0.1);
      border: 1px solid rgba(6, 182, 212, 0.25);
      padding: 3px 6px;
      border-radius: 4px;
    }

    .lab-inputs {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .lab-field {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .lab-field label {
      width: 80px;
      font-size: 11px;
      color: var(--text-dim);
      flex-shrink: 0;
    }

    .lab-field input {
      flex: 1;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid var(--border-subtle);
      border-radius: 4px;
      color: var(--text-main);
      padding: 6px 8px;
      font-size: 12px;
      outline: none;
    }

    .lab-field input:focus {
      border-color: var(--violet);
    }

    .lab-preview {
      background: rgba(15, 23, 42, 0.8);
      border: 1px solid rgba(56, 189, 248, 0.25);
      border-radius: var(--radius-sm);
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .preview-text {
      font-size: 12px;
      color: #7dd3fc;
      line-height: 1.4;
      font-style: italic;
    }

    .btn-copy-prompt {
      align-self: flex-start;
      background: linear-gradient(135deg, #0284c7, #2563eb);
      color: #ffffff;
      font-size: 11px;
      font-weight: 700;
      padding: 6px 12px;
      border-radius: 6px;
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
export class RctfModalComponent {
  workshop = inject(WorkshopService);
  sound = inject(SoundService);
  close = output<void>();

  customR = 'Actúa como creador de videojuegos senior.';
  customC = 'Somos estudiantes de 16 años creando un prototipo de juego para resolver el problema de la contaminación.';
  customT = 'Dame 3 mecánicas de juego adictivas donde limpiar el agua te dé poderes mágicos.';
  customF = 'En viñetas claras con nombre de la habilidad y costo de energía.';

  copied = signal<boolean>(false);

  get fullGeneratedPrompt(): string {
    return `${this.customR.trim()} ${this.customC.trim()} ${this.customT.trim()} ${this.customF.trim()}`;
  }

  loadPreset(): void {
    this.customR = 'Actúa como un jugador tramposo y crítico de videojuegos.';
    this.customC = 'Tenemos un juego 2D de plataformas donde se gana recogiendo 10 semillas mágicas.';
    this.customT = 'Encuentra 2 formas de romper estas reglas (exploits) y sugiere cómo parcharlo.';
    this.customF = 'En 2 puntos numerados con Bug y Solución en máximo 2 líneas cada uno.';
    this.sound.playClick();
  }

  copyPrompt(): void {
    navigator.clipboard?.writeText(this.fullGeneratedPrompt);
    this.copied.set(true);
    this.sound.playSuccess();
    setTimeout(() => this.copied.set(false), 2200);
  }

  saveAsStarAndClose(): void {
    this.workshop.setStarPrompt(this.fullGeneratedPrompt);
    this.sound.playSuccess();
    this.close.emit();
  }
}
