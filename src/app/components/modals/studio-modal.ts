import { Component, inject, output, signal } from '@angular/core';
import { WorkshopService } from '../../services/workshop.service';
import { SoundService } from '../../services/sound.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-studio-modal',
  imports: [FormsModule],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-dialog glass-panel" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="title-with-icon">
            <span class="header-icon">👥</span>
            <div>
              <h2 class="modal-title">Nuestro Estudio de Desarrollo</h2>
              <p class="modal-sub">Configura tu equipo de ingeniería de software (3 a 4 personas)</p>
            </div>
          </div>
          <button type="button" class="close-btn" (click)="close.emit()">✕</button>
        </div>

        <div class="modal-body">
          <div class="form-group">
            <label class="form-label" for="studioName">
              <span>🏷️</span> Nombre del Estudio
            </label>
            <input 
              id="studioName"
              type="text" 
              class="form-input selectable" 
              placeholder="Ej: PixelForge Games, Quantum Devs..."
              [ngModel]="workshop.team().name"
              (ngModelChange)="workshop.updateTeamName($event)" />
          </div>

          <div class="form-group">
            <div class="members-header">
              <label class="form-label">
                <span>🎮</span> Integrantes del Equipo ({{ workshop.team().members.length }})
              </label>
              @if (workshop.team().members.length < 5) {
                <button type="button" class="btn-sm-action" (click)="addMember()">+ Añadir</button>
              }
            </div>

            <div class="members-list">
              @for (member of workshop.team().members; track $index) {
                <div class="member-item">
                  <span class="member-role-badge">{{ getRoleEmoji($index) }}</span>
                  <div class="member-input-wrap">
                    <input 
                      type="text" 
                      class="form-input member-input selectable"
                      placeholder="Nombre del integrante..."
                      [ngModel]="member"
                      (ngModelChange)="workshop.updateMember($index, $event)" />
                    <span class="role-title">{{ getRoleTitle($index) }}</span>
                  </div>
                  @if (workshop.team().members.length > 2) {
                    <button type="button" class="del-btn" (click)="removeMember($index)" title="Eliminar">✕</button>
                  }
                </div>
              }
            </div>
          </div>

          <!-- Star Prompt Storage -->
          <div class="form-group">
            <label class="form-label" for="starPrompt">
              <span>★</span> Nuestro Prompt Estrella (El mejor que usaron con la IA)
            </label>
            <textarea 
              id="starPrompt"
              rows="3" 
              class="form-textarea selectable" 
              placeholder="Escribe o pega aquí el prompt que mejores resultados le dio a su equipo..."
              [ngModel]="workshop.team().starPrompt"
              (ngModelChange)="workshop.setStarPrompt($event)"></textarea>
            <span class="input-tip">💡 Recuerden escribir este prompt estrella en la esquina inferior del póster.</span>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-primary" (click)="saveAndClose()">
            <span>✓</span> Guardar Estudio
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
      max-width: 520px;
      max-height: 90vh;
      overflow-y: auto;
      background: #0f1626;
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

    .close-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      color: var(--text-main);
    }

    .modal-body {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-label {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-dim);
      display: flex;
      align-items: center;
      gap: 6px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .form-input, .form-textarea {
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-sm);
      color: var(--text-main);
      padding: 10px 14px;
      font-family: inherit;
      font-size: 14px;
      outline: none;
      transition: all 0.2s ease;
    }

    .form-input:focus, .form-textarea:focus {
      border-color: var(--violet);
      box-shadow: 0 0 10px var(--violet-glow);
    }

    .members-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .btn-sm-action {
      font-size: 11px;
      font-weight: 700;
      color: var(--cyan);
      background: rgba(6, 182, 212, 0.12);
      border: 1px solid rgba(6, 182, 212, 0.3);
      padding: 3px 8px;
      border-radius: 4px;
    }

    .members-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .member-item {
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(255, 255, 255, 0.02);
      padding: 6px 10px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-subtle);
    }

    .member-role-badge {
      font-size: 18px;
      width: 28px;
      text-align: center;
    }

    .member-input-wrap {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .member-input {
      padding: 6px 10px;
      font-size: 13px;
    }

    .role-title {
      font-size: 10px;
      color: var(--cyan);
      font-weight: 600;
    }

    .del-btn {
      width: 24px;
      height: 24px;
      border-radius: 4px;
      color: var(--rose);
      font-size: 12px;
    }

    .del-btn:hover {
      background: rgba(244, 63, 94, 0.15);
    }

    .input-tip {
      font-size: 11px;
      color: var(--text-muted);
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
export class StudioModalComponent {
  workshop = inject(WorkshopService);
  sound = inject(SoundService);
  close = output<void>();

  private roles = [
    { title: 'Product Owner / Lead Designer', emoji: '👑' },
    { title: 'Tech Lead / Prompt Engineer', emoji: '💻' },
    { title: 'Narrative & World Builder', emoji: '📜' },
    { title: 'QA Tester / Bug Hunter', emoji: '🔍' },
    { title: 'Art & UI Specialist', emoji: '🎨' }
  ];

  getRoleEmoji(index: number): string {
    return this.roles[index % this.roles.length].emoji;
  }

  getRoleTitle(index: number): string {
    return this.roles[index % this.roles.length].title;
  }

  addMember(): void {
    this.sound.playClick();
    this.workshop.addMember();
  }

  removeMember(index: number): void {
    this.sound.playClick();
    this.workshop.removeMember(index);
  }

  saveAndClose(): void {
    this.sound.playSuccess();
    this.close.emit();
  }
}
