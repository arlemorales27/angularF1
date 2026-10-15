import { Component, inject, signal } from '@angular/core';
import { WorkshopService } from '../../services/workshop.service';
import { SoundService } from '../../services/sound.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-level-view',
  imports: [FormsModule],
  template: `
    @if (workshop.currentLevel(); as lvl) {
      <div class="level-card glass-panel">
        
        <!-- Top Level Meta & Timer -->
        <div class="level-top-row">
          <div class="level-meta-left">
            <div class="level-badges">
              <span class="badge-phase">{{ lvl.sprintPhase }}</span>
              <span class="badge-xp">+{{ lvl.xpReward }} XP</span>
            </div>
            <h2 class="level-heading">{{ lvl.numberStr }}. {{ lvl.name }}</h2>
            <span class="level-material">🎒 {{ lvl.material }}</span>
          </div>

          <!-- Compact Sprint Timer -->
          <div class="timer-pill" [class.running]="workshop.isTimerRunning()">
            <div class="timer-display">
              <span class="timer-clock" [class.danger]="workshop.activeTimerSeconds() < 60">
                {{ workshop.formatTime(workshop.activeTimerSeconds()) }}
              </span>
            </div>
            <div class="timer-btn-group">
              <button 
                type="button" 
                class="btn-timer-toggle"
                (click)="workshop.toggleTimer()"
                [attr.aria-label]="workshop.isTimerRunning() ? 'Pausar temporizador' : 'Iniciar temporizador'">
                {{ workshop.isTimerRunning() ? '⏸' : '▶' }}
              </button>
              <button 
                type="button" 
                class="btn-timer-rst" 
                (click)="workshop.resetTimer()" 
                title="Reiniciar temporizador"
                aria-label="Reiniciar temporizador">
                ↺
              </button>
            </div>
          </div>
        </div>

        <!-- SPECIAL 30s PITCH TIMER (FOR BOSS LEVEL ONLY) -->
        @if (lvl.id === 5) {
          <div class="boss-pitch-card">
            <div class="pitch-top">
              <span class="pitch-title">🎤 Cronómetro de Pitch (30s)</span>
              <span class="pitch-tagline">Nombre · Misión · Bug v2</span>
            </div>
            <div class="pitch-clock-row">
              <div class="pitch-num-wrap" [class.danger]="workshop.pitchTimerSeconds() <= 5">
                <span class="pitch-big-num">{{ workshop.pitchTimerSeconds() }}s</span>
              </div>
              <div class="pitch-controls">
                <button 
                  type="button" 
                  class="btn-pitch-start" 
                  [class.running]="workshop.isPitchRunning()"
                  (click)="workshop.togglePitchTimer()">
                  {{ workshop.isPitchRunning() ? 'Pausar' : '¡Iniciar Pitch!' }}
                </button>
                <button type="button" class="btn-pitch-rst" (click)="workshop.resetPitchTimer()">↺ 30s</button>
              </div>
            </div>
          </div>
        }

        <!-- 3 SPRINT TASKS (CHECKLIST) -->
        <section class="tasks-section" aria-label="Tareas del nivel">
          <div class="section-label-row">
            <span class="section-badge">PASO A PASO</span>
            <span class="section-progress">
              {{ countCompletedSteps(lvl) }}/3 completados
            </span>
          </div>

          <div class="tasks-list">
            @for (step of lvl.steps; track step.id) {
              <div 
                class="task-item" 
                [class.checked]="step.completed"
                (click)="workshop.toggleStep(lvl.id, step.id)"
                role="checkbox"
                [attr.aria-checked]="step.completed"
                tabindex="0"
                (keydown.enter)="workshop.toggleStep(lvl.id, step.id)">
                
                <div class="checkbox-box" [class.active]="step.completed">
                  @if (step.completed) {
                    <span>✓</span>
                  }
                </div>

                <div class="task-details">
                  <span class="task-num">Paso {{ step.id }}</span>
                  <p class="task-title">{{ step.text }}</p>
                  @if (step.hint) {
                    <span class="task-hint">{{ step.hint }}</span>
                  }
                </div>
              </div>
            }
          </div>

          <!-- OPTIONAL EXPANDABLE HELPER ACCORDIONS (Reduces clutter) -->
          @if (lvl.id === 1) {
            <div class="helper-accordion">
              <button type="button" class="accordion-toggle" (click)="toggleHelper()">
                <span>🎲 ¿Necesitan inspiración para los 30s?</span>
                <span class="toggle-icon">{{ helperOpen() ? '▲' : '▼' }}</span>
              </button>
              @if (helperOpen()) {
                <div class="accordion-body">
                  <div class="roulette-box">
                    <p class="roulette-result">{{ currentCrazyIdea() }}</p>
                    <button type="button" class="btn-roll-again" (click)="rollCrazyIdea()">🎲 Girar otra idea</button>
                  </div>
                </div>
              }
            </div>
          }

          @if (lvl.id === 2) {
            <div class="helper-accordion">
              <button type="button" class="accordion-toggle" (click)="toggleHelper()">
                <span>📝 ¿Cómo redactar la Historia de Usuario?</span>
                <span class="toggle-icon">{{ helperOpen() ? '▲' : '▼' }}</span>
              </button>
              @if (helperOpen()) {
                <div class="accordion-body">
                  <div class="formula-box">
                    <p class="formula-text">
                      "Como <strong>[jugador]</strong> quiero <strong>[hacer X acción]</strong> para <strong>[obtener Y beneficio]</strong>."
                    </p>
                    <span class="formula-sub">Ejemplo: "Como mago novato, quiero lanzar bolas de hielo para congelar el fuego del dragón."</span>
                  </div>
                </div>
              }
            </div>
          }

          @if (lvl.id === 3) {
            <div class="helper-accordion">
              <button type="button" class="accordion-toggle" (click)="toggleHelper()">
                <span>🎨 Esquema de las 4 Zonas del Póster</span>
                <span class="toggle-icon">{{ helperOpen() ? '▲' : '▼' }}</span>
              </button>
              @if (helperOpen()) {
                <div class="accordion-body">
                  <div class="mini-blueprint-grid">
                    <div class="mini-quad">1. Nombre & Logo</div>
                    <div class="mini-quad">2. Personaje & Mundo</div>
                    <div class="mini-quad">3. Tres Reglas</div>
                    <div class="mini-quad">4. Pantalla Nivel 1</div>
                  </div>
                </div>
              }
            </div>
          }

          @if (lvl.id === 4) {
            <div class="helper-accordion">
              <button type="button" class="accordion-toggle" (click)="toggleHelper()">
                <span>🐛 Registro de Bug & Estampador v2</span>
                <span class="toggle-icon">{{ helperOpen() ? '▲' : '▼' }}</span>
              </button>
              @if (helperOpen()) {
                <div class="accordion-body">
                  <div class="stamp-box">
                    <button 
                      type="button" 
                      class="btn-stamp-toggle" 
                      [class.stamped]="workshop.bugFixedStamp()"
                      (click)="workshop.toggleBugFixedStamp()">
                      {{ workshop.bugFixedStamp() ? '✓ Sello v2 Estampado en Póster' : 'Estampar Sello v2 en Póster' }}
                    </button>
                    <p class="stamp-tip">Escriban "v2" con el marcador grueso sobre la regla corregida.</p>
                  </div>
                </div>
              }
            </div>
          }

          @if (lvl.id === 5) {
            <div class="helper-accordion">
              <button type="button" class="accordion-toggle" (click)="toggleHelper()">
                <span>🗳️ Voto por el Póster Favorito</span>
                <span class="toggle-icon">{{ helperOpen() ? '▲' : '▼' }}</span>
              </button>
              @if (helperOpen()) {
                <div class="accordion-body">
                  <div class="vote-input-wrap">
                    <input 
                      type="text" 
                      class="vote-field"
                      placeholder="Nombre del equipo o juego favorito..."
                      [ngModel]="workshop.votedTeam()"
                      (ngModelChange)="workshop.setVotedTeam($event)" />
                    <span class="vote-rule">⚠️ Regla: vota por otro equipo, ¡no por el tuyo!</span>
                  </div>
                </div>
              }
            </div>
          }
        </section>

        <!-- PROMPT PARA LA IA (COPILOTO) -->
        <section class="prompt-section" aria-label="Prompt para el copiloto de IA">
          <div class="prompt-header">
            <div class="prompt-title-wrap">
              <span class="prompt-emoji">🤖</span>
              <span class="prompt-heading">Copiloto IA</span>
            </div>
            <span class="prompt-subheading">Personaliza y copia con un toque</span>
          </div>

          <!-- Variable Inputs -->
          @if (lvl.promptFields.length > 0) {
            <div class="prompt-inputs-group">
              @for (field of lvl.promptFields; track field.key) {
                <div class="input-line">
                  <label class="input-lbl">{{ field.label }}:</label>
                  <input 
                    type="text" 
                    class="input-ctrl selectable"
                    [placeholder]="field.placeholder"
                    [ngModel]="field.value"
                    (ngModelChange)="workshop.updateField(lvl.id, field.key, $event)" />
                </div>
              }
            </div>
          }

          <!-- Live Prompt Quote -->
          <div class="prompt-quote-box selectable">
            <p class="prompt-text">"{{ workshop.getCompiledPrompt(lvl) }}"</p>
          </div>

          <!-- Big Copy Action Button -->
          <button 
            type="button" 
            class="btn-copy-cta" 
            [class.success]="promptCopied()"
            (click)="copyPrompt(workshop.getCompiledPrompt(lvl))">
            @if (promptCopied()) {
              <span>✓ ¡Copiado! Pégalo en ChatGPT o Gemini</span>
            } @else {
              <span>📋 Copiar Prompt para la IA</span>
            }
          </button>
        </section>

        <!-- DELIVERABLE & LEVEL COMPLETION -->
        <div class="deliverable-card" [class.done]="lvl.completed">
          <div class="deliv-text-group">
            <span class="deliv-kicker">ENTREGABLE DEL NIVEL</span>
            <p class="deliv-desc">{{ lvl.deliverableTitle }}</p>
          </div>

          <button 
            type="button" 
            class="btn-complete-level"
            [class.completed]="lvl.completed"
            (click)="workshop.claimLevelReward(lvl.id)">
            @if (lvl.completed) {
              <span>✓ Nivel Completado (+{{ lvl.xpReward }} XP)</span>
            } @else {
              <span>★ Marcar Nivel Listo (+{{ lvl.xpReward }} XP)</span>
            }
          </button>
        </div>

      </div>
    }
  `,
  styles: [`
    .level-card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      background: rgba(14, 20, 32, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-lg);
    }

    /* Top Level Meta & Timer */
    .level-top-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .level-meta-left {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .level-badges {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .badge-phase {
      font-size: 10px;
      font-weight: 700;
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.25);
      padding: 2px 8px;
      border-radius: 4px;
      text-transform: uppercase;
    }

    .badge-xp {
      font-size: 10px;
      font-weight: 800;
      color: #fbbf24;
      background: rgba(245, 158, 11, 0.12);
      border: 1px solid rgba(245, 158, 11, 0.3);
      padding: 2px 6px;
      border-radius: 4px;
    }

    .level-heading {
      font-family: var(--font-display);
      font-size: 20px;
      font-weight: 800;
      color: #ffffff;
      margin: 0;
      line-height: 1.2;
    }

    .level-material {
      font-size: 11px;
      color: #94a3b8;
      font-weight: 500;
    }

    /* Compact Sprint Timer Pill */
    .timer-pill {
      display: flex;
      align-items: center;
      gap: 6px;
      background: rgba(0, 0, 0, 0.4);
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 6px 10px;
      border-radius: var(--radius-md);
      flex-shrink: 0;
    }

    .timer-pill.running {
      border-color: #38bdf8;
      background: rgba(56, 189, 248, 0.08);
    }

    .timer-clock {
      font-family: var(--font-display);
      font-size: 16px;
      font-weight: 800;
      color: #38bdf8;
      letter-spacing: 0.5px;
    }

    .timer-clock.danger {
      color: #f43f5e;
    }

    .timer-btn-group {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .btn-timer-toggle {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #0284c7;
      color: #ffffff;
      font-size: 11px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .btn-timer-rst {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.06);
      color: #94a3b8;
      font-size: 12px;
    }

    /* Boss Pitch 30s Card */
    .boss-pitch-card {
      background: linear-gradient(135deg, rgba(244, 63, 94, 0.12), rgba(124, 58, 237, 0.15));
      border: 1px solid rgba(244, 63, 94, 0.35);
      border-radius: var(--radius-md);
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .pitch-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .pitch-title {
      font-size: 12px;
      font-weight: 800;
      color: #fb7185;
    }

    .pitch-tagline {
      font-size: 10px;
      color: #cbd5e1;
    }

    .pitch-clock-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .pitch-big-num {
      font-family: var(--font-display);
      font-size: 26px;
      font-weight: 900;
      color: #fbbf24;
    }

    .pitch-num-wrap.danger .pitch-big-num {
      color: #f43f5e;
    }

    .pitch-controls {
      display: flex;
      gap: 6px;
    }

    .btn-pitch-start {
      background: #f43f5e;
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 6px;
    }

    .btn-pitch-start.running {
      background: #f59e0b;
    }

    .btn-pitch-rst {
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      font-size: 11px;
      padding: 6px 10px;
      border-radius: 6px;
    }

    /* Tasks Checklist */
    .tasks-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .section-label-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .section-badge {
      font-size: 10px;
      font-weight: 800;
      color: #94a3b8;
      letter-spacing: 0.8px;
    }

    .section-progress {
      font-size: 11px;
      font-weight: 700;
      color: #38bdf8;
    }

    .tasks-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .task-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px 14px;
      border-radius: var(--radius-md);
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
      cursor: pointer;
      min-height: 52px;
      transition: all 0.15s ease;
    }

    .task-item:hover {
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(255, 255, 255, 0.15);
    }

    .task-item.checked {
      background: rgba(16, 185, 129, 0.06);
      border-color: rgba(16, 185, 129, 0.25);
    }

    .checkbox-box {
      width: 24px;
      height: 24px;
      border-radius: 6px;
      border: 2px solid #64748b;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 13px;
      font-weight: 900;
      background: rgba(0, 0, 0, 0.2);
      flex-shrink: 0;
      margin-top: 1px;
      transition: all 0.15s ease;
    }

    .checkbox-box.active {
      background: #10b981;
      border-color: #10b981;
    }

    .task-details {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1;
    }

    .task-num {
      font-size: 10px;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
    }

    .task-title {
      font-size: 14px;
      font-weight: 600;
      color: #f8fafc;
      line-height: 1.35;
      margin: 0;
    }

    .task-item.checked .task-title {
      color: #a7f3d0;
    }

    .task-hint {
      font-size: 11px;
      color: #94a3b8;
      line-height: 1.3;
    }

    /* Expandable Accordion Helpers */
    .helper-accordion {
      background: rgba(0, 0, 0, 0.25);
      border: 1px dashed rgba(255, 255, 255, 0.12);
      border-radius: var(--radius-sm);
      overflow: hidden;
    }

    .accordion-toggle {
      width: 100%;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: #c4b5fd;
      font-size: 12px;
      font-weight: 600;
      text-align: left;
    }

    .toggle-icon {
      font-size: 9px;
      color: #94a3b8;
    }

    .accordion-body {
      padding: 10px 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      background: rgba(0, 0, 0, 0.15);
    }

    .roulette-box {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .roulette-result {
      font-size: 13px;
      color: #e2e8f0;
      font-weight: 600;
      margin: 0;
    }

    .btn-roll-again {
      align-self: flex-start;
      font-size: 11px;
      font-weight: 700;
      padding: 5px 10px;
      border-radius: 6px;
      background: rgba(124, 58, 237, 0.25);
      border: 1px solid rgba(124, 58, 237, 0.5);
      color: #c4b5fd;
    }

    .formula-text {
      font-size: 12px;
      color: #ffffff;
      line-height: 1.4;
      margin: 0 0 4px 0;
    }

    .formula-sub {
      font-size: 11px;
      color: #94a3b8;
      font-style: italic;
    }

    .mini-blueprint-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }

    .mini-quad {
      padding: 6px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px dashed rgba(255, 255, 255, 0.15);
      border-radius: 4px;
      font-size: 10px;
      font-weight: 600;
      color: #cbd5e1;
      text-align: center;
    }

    .stamp-box {
      display: flex;
      flex-direction: column;
      gap: 6px;
      align-items: center;
    }

    .btn-stamp-toggle {
      font-size: 12px;
      font-weight: 700;
      padding: 8px 14px;
      border-radius: 6px;
      background: rgba(244, 63, 94, 0.15);
      border: 1px solid rgba(244, 63, 94, 0.4);
      color: #fb7185;
    }

    .btn-stamp-toggle.stamped {
      background: #10b981;
      border-color: #10b981;
      color: #ffffff;
    }

    .stamp-tip {
      font-size: 10px;
      color: #94a3b8;
      margin: 0;
    }

    .vote-input-wrap {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .vote-field {
      width: 100%;
      padding: 8px 10px;
      background: rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 6px;
      color: #ffffff;
      font-size: 12px;
      outline: none;
    }

    .vote-field:focus {
      border-color: #38bdf8;
    }

    .vote-rule {
      font-size: 10px;
      color: #f59e0b;
    }

    /* Prompt Section */
    .prompt-section {
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid rgba(56, 189, 248, 0.25);
      border-radius: var(--radius-md);
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .prompt-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .prompt-title-wrap {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .prompt-emoji {
      font-size: 16px;
    }

    .prompt-heading {
      font-size: 13px;
      font-weight: 800;
      color: #38bdf8;
    }

    .prompt-subheading {
      font-size: 10px;
      color: #94a3b8;
    }

    .prompt-inputs-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .input-line {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .input-lbl {
      font-size: 11px;
      font-weight: 700;
      color: #cbd5e1;
    }

    .input-ctrl {
      background: rgba(0, 0, 0, 0.4);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 6px;
      padding: 8px 10px;
      color: #ffffff;
      font-size: 13px;
      outline: none;
    }

    .input-ctrl:focus {
      border-color: #38bdf8;
    }

    .prompt-quote-box {
      background: rgba(0, 0, 0, 0.5);
      border-left: 3px solid #38bdf8;
      padding: 10px 12px;
      border-radius: 4px;
    }

    .prompt-text {
      font-size: 13px;
      color: #93c5fd;
      line-height: 1.45;
      font-style: italic;
      margin: 0;
    }

    .btn-copy-cta {
      width: 100%;
      min-height: 44px;
      background: linear-gradient(135deg, #0284c7, #2563eb);
      color: #ffffff;
      font-weight: 700;
      font-size: 13px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(2, 132, 199, 0.3);
    }

    .btn-copy-cta.success {
      background: linear-gradient(135deg, #10b981, #059669);
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
    }

    /* Deliverable Card */
    .deliverable-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      border-radius: var(--radius-md);
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }

    .deliverable-card.done {
      border-color: rgba(16, 185, 129, 0.35);
      background: rgba(16, 185, 129, 0.06);
    }

    .deliv-text-group {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1;
    }

    .deliv-kicker {
      font-size: 9px;
      font-weight: 800;
      color: #64748b;
      letter-spacing: 0.5px;
    }

    .deliv-desc {
      font-size: 12px;
      font-weight: 700;
      color: #f1f5f9;
      margin: 0;
      line-height: 1.3;
    }

    .btn-complete-level {
      min-height: 42px;
      padding: 0 16px;
      border-radius: 8px;
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: #ffffff;
      font-size: 12px;
      font-weight: 800;
      white-space: nowrap;
      box-shadow: 0 3px 10px rgba(245, 158, 11, 0.3);
    }

    .btn-complete-level.completed {
      background: rgba(16, 185, 129, 0.2);
      border: 1px solid #10b981;
      color: #34d399;
      box-shadow: none;
    }

    @media (max-width: 440px) {
      .level-top-row {
        flex-direction: column;
        align-items: stretch;
      }
      .timer-pill {
        justify-content: space-between;
      }
      .deliverable-card {
        flex-direction: column;
        align-items: stretch;
      }
      .btn-complete-level {
        width: 100%;
      }
    }
  `]
})
export class LevelViewComponent {
  workshop = inject(WorkshopService);
  sound = inject(SoundService);

  promptCopied = signal<boolean>(false);
  helperOpen = signal<boolean>(false);

  crazyIdeas = [
    '🐱 Gatos ninja + Resolver la escasez de agua potable en el año 2080',
    '🚀 Simulador de cocina callejera + Gravedad cero en una nave espacial',
    '⚡ Parkour urbano + Apagón eléctrico masivo por tormenta solar',
    '🦖 Dinosaurios detectives + Resolver misterios de corrupción',
    '🌱 Robot jardinero diminuto + Limpiar microplásticos del océano Pacífico',
    '🧙‍♂️ Hechicero de lógica + Salvar la economía de un reino medieval'
  ];

  currentCrazyIdea = signal<string>(this.crazyIdeas[0]);

  countCompletedSteps(lvl: any): number {
    return lvl.steps.filter((s: any) => s.completed).length;
  }

  toggleHelper(): void {
    this.sound.playClick();
    this.helperOpen.set(!this.helperOpen());
  }

  rollCrazyIdea(): void {
    this.sound.playClick();
    const nextIdx = Math.floor(Math.random() * this.crazyIdeas.length);
    this.currentCrazyIdea.set(this.crazyIdeas[nextIdx]);
  }

  copyPrompt(text: string): void {
    navigator.clipboard?.writeText(text);
    this.sound.playSuccess();
    this.promptCopied.set(true);
    setTimeout(() => this.promptCopied.set(false), 2200);
  }
}
