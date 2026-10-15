import { Injectable, signal, computed, inject } from '@angular/core';
import { SoundService } from './sound.service';
import { ConfettiService } from './confetti.service';

export interface StepItem {
  id: number;
  text: string;
  completed: boolean;
  hint?: string;
}

export interface LevelData {
  id: number;
  numberStr: string;
  name: string;
  subtitle: string;
  durationMinutes: number;
  durationSeconds: number;
  xpReward: number;
  material: string;
  sprintPhase: string;
  sprintPhaseNumber: string;
  color: string;
  icon: string;
  steps: StepItem[];
  promptTemplate: string;
  promptFields: { key: string; label: string; placeholder: string; value: string }[];
  deliverableTitle: string;
  completed: boolean;
}

export interface TeamStudio {
  name: string;
  members: string[];
  gameName: string;
  starPrompt: string;
}

@Injectable({
  providedIn: 'root'
})
export class WorkshopService {
  private sound = inject(SoundService);
  private confetti = inject(ConfettiService);

  readonly currentLevelIndex = signal<number>(0);

  // Active Timer signals
  readonly activeTimerSeconds = signal<number>(15 * 60);
  readonly isTimerRunning = signal<boolean>(false);
  private timerInterval: ReturnType<typeof setInterval> | null = null;

  // 30s Pitch Timer for Final Boss
  readonly pitchTimerSeconds = signal<number>(30);
  readonly isPitchRunning = signal<boolean>(false);
  private pitchInterval: ReturnType<typeof setInterval> | null = null;

  // Team studio state
  readonly team = signal<TeamStudio>({
    name: 'Estudio Alpha',
    members: ['Desarrollador 1', 'Desarrolladora 2', 'Diseñador 3', 'Guionista 4'],
    gameName: '',
    starPrompt: ''
  });

  // Bug Fix stamp signal for Level 4
  readonly bugFixedStamp = signal<boolean>(false);

  // Levels list
  readonly levels = signal<LevelData[]>([
    {
      id: 1,
      numberStr: '1',
      name: 'Imaginar',
      subtitle: 'Descubrir · ¿Qué y para quién?',
      durationMinutes: 15,
      durationSeconds: 15 * 60,
      xpReward: 100,
      material: 'Hoja de bloc 1',
      sprintPhase: 'Descubrir',
      sprintPhaseNumber: '1',
      color: '#38bdf8',
      icon: '💡',
      steps: [
        { id: 1, text: 'Cada uno lanza una idea loca en 30 s, ¡sin juzgar!', completed: false, hint: 'Brainstorming rápido: no hay malas ideas al inicio.' },
        { id: 2, text: 'Pidan ideas a la IA y mézclenlas con las suyas.', completed: false, hint: 'Usa el prompt de abajo con ChatGPT o Gemini.' },
        { id: 3, text: 'Elijan nombre, personaje, mundo y misión.', completed: false, hint: 'Consenso del equipo: definan la identidad básica del juego.' }
      ],
      promptTemplate: 'Actúa como creador de videojuegos. Somos estudiantes de 16 años. Dame 5 ideas originales que mezclen [lo que nos gusta] con [un problema real].',
      promptFields: [
        { key: 'gustos', label: 'Lo que nos gusta', placeholder: 'Ej: parkour, robots samuráis, gatos espaciales', value: '' },
        { key: 'problema', label: 'Un problema real', placeholder: 'Ej: contaminación plástica, tráfico urbano, ansiedad', value: '' }
      ],
      deliverableTitle: 'Hoja 1 con nombre, personaje, mundo y misión',
      completed: false
    },
    {
      id: 2,
      numberStr: '2',
      name: 'Diseñar',
      subtitle: 'Requisitos y Diseño · ¿Cómo funcionará?',
      durationMinutes: 20,
      durationSeconds: 20 * 60,
      xpReward: 100,
      material: 'Hoja de bloc 2',
      sprintPhase: 'Requisitos & Diseñar',
      sprintPhaseNumber: '2 y 3',
      color: '#a855f7',
      icon: '📐',
      steps: [
        { id: 1, text: '3 reglas: cómo se gana, cómo se pierde y un poder especial.', completed: false, hint: 'Mecánicas claras: condiciones de victoria y derrota.' },
        { id: 2, text: '1 historia de usuario: "Como jugador quiero... para...".', completed: false, hint: 'Enfócate en la motivación y recompensa del jugador.' },
        { id: 3, text: 'Boceto pequeño de la pantalla del nivel 1.', completed: false, hint: 'Dibuja la UI básica: vidas, puntuación y escenario.' }
      ],
      promptTemplate: 'Actúa como un jugador tramposo: encuentra 2 formas de romper estas reglas y cómo arreglarlas: [reglas].',
      promptFields: [
        { key: 'reglas', label: 'Nuestras 3 reglas', placeholder: 'Ej: Se gana recolectando 10 gemas, se pierde al caer al vacío, poder: salto triple', value: '' }
      ],
      deliverableTitle: 'Hoja 2 con reglas, historia y boceto',
      completed: false
    },
    {
      id: 3,
      numberStr: '3',
      name: 'Construir',
      subtitle: 'Hacer el prototipo en el pliego bond',
      durationMinutes: 25,
      durationSeconds: 25 * 60,
      xpReward: 200,
      material: 'Pliego bond + marcador',
      sprintPhase: 'Construir',
      sprintPhaseNumber: '4',
      color: '#f59e0b',
      icon: '🔨',
      steps: [
        { id: 1, text: 'Dividan el pliego en 4 zonas (ver modelo del póster).', completed: false, hint: 'Dobla el pliego en 4 cuadrantes para organizar el espacio.' },
        { id: 2, text: 'Pasen en grande: logo, personaje, reglas y pantalla.', completed: false, hint: 'Usa títulos grandes y dibujos llamativos que se vean de lejos.' },
        { id: 3, text: 'Primero lo esencial; los adornos, al final.', completed: false, hint: 'Prioricen el contenido legible antes de decorar los bordes.' }
      ],
      promptTemplate: 'Dame 3 nombres épicos y un eslogan de máximo 8 palabras para un videojuego sobre [nuestra idea].',
      promptFields: [
        { key: 'idea', label: 'Nuestra idea de juego', placeholder: 'Ej: Un robot que reforesta la Amazonía esquivando drones', value: '' }
      ],
      deliverableTitle: 'Póster v1 con las 4 zonas completas',
      completed: false
    },
    {
      id: 4,
      numberStr: '4',
      name: 'Probar y mejorar',
      subtitle: 'Buscar bugs e iterar hacia la v2',
      durationMinutes: 10,
      durationSeconds: 10 * 60,
      xpReward: 100,
      material: 'Su póster',
      sprintPhase: 'Probar & Iterar',
      sprintPhaseNumber: '5 y 6',
      color: '#10b981',
      icon: '🧪',
      steps: [
        { id: 1, text: 'Alguien de otro equipo "juega" en voz alta con su póster.', completed: false, hint: 'Observa qué no entienden sin darles pistas.' },
        { id: 2, text: 'Anoten el bug más grande: confuso, injusto o aburrido.', completed: false, hint: 'Cualquier fricción de juego es un bug a solucionar.' },
        { id: 3, text: 'Arréglenlo con el marcador y escriban "v2".', completed: false, hint: 'Modifiquen la regla o la pantalla directamente en el papel.' }
      ],
      promptTemplate: 'Un jugador dijo que esto de nuestro juego es confuso: [bug]. Dame 2 soluciones simples.',
      promptFields: [
        { key: 'bug', label: 'El bug o confusión encontrada', placeholder: 'Ej: No queda claro cómo se activa el poder especial al inicio', value: '' }
      ],
      deliverableTitle: 'Sello "v2 · bug arreglado" en el póster',
      completed: false
    },
    {
      id: 5,
      numberStr: 'Jefe final',
      name: 'Galería y pitch',
      subtitle: 'Pitch de 30s en la pared y votación',
      durationMinutes: 10,
      durationSeconds: 10 * 60,
      xpReward: 100,
      material: 'La pared del salón',
      sprintPhase: 'Iterar y entregar',
      sprintPhaseNumber: '6',
      color: '#f43f5e',
      icon: '👑',
      steps: [
        { id: 1, text: 'Peguen el póster en la pared.', completed: false, hint: 'Exhiban el prototipo con las dos hojas de bloc pegadas atrás.' },
        { id: 2, text: 'Pitch de 30 s: nombre, misión y bug arreglado.', completed: false, hint: 'Usen el cronómetro de 30 segundos integrado aquí abajo.' },
        { id: 3, text: 'Voten con un punto por su favorito (¡no el propio!).', completed: false, hint: 'Valoren la originalidad, claridad de reglas y pasión del pitch.' }
      ],
      promptTemplate: 'Convierte esto en un pitch emocionante de 30 segundos: [nombre, misión y bug arreglado].',
      promptFields: [
        { key: 'pitch', label: 'Nombre, misión y bug arreglado', placeholder: 'Ej: Eco-Bots, salvar el bosque de incendios, antes era confuso el salto doble', value: '' }
      ],
      deliverableTitle: 'Pitch presentado y voto emitido',
      completed: false
    }
  ]);

  // Voted team name for final boss
  readonly votedTeam = signal<string>('');

  // Total XP computed from levels completed
  readonly totalXp = computed(() => {
    return this.levels().reduce((acc, lvl) => (lvl.completed ? acc + lvl.xpReward : acc), 0);
  });

  // Rank Info computed
  readonly rank = computed(() => {
    const xp = this.totalXp();
    if (xp >= 600) {
      return {
        title: 'Leyenda',
        tagline: '¡Arquitecto Legendario de Videojuegos!',
        tier: 3,
        icon: '👑',
        badgeClass: 'rank-leyenda',
        color: '#fbbf24',
        glow: 'rgba(251, 191, 36, 0.5)',
        minXp: 600,
        nextXp: 600,
        progressPercent: 100
      };
    } else if (xp >= 450) {
      return {
        title: 'Dev',
        tagline: '¡Desarrollador con visión de producto!',
        tier: 2,
        icon: '🥇',
        badgeClass: 'rank-dev',
        color: '#a855f7',
        glow: 'rgba(168, 85, 247, 0.5)',
        minXp: 450,
        nextXp: 600,
        progressPercent: Math.round(((xp - 450) / 150) * 100)
      };
    } else if (xp >= 300) {
      return {
        title: 'Aprendiz',
        tagline: '¡Bases sólidas de ingeniería de software!',
        tier: 1,
        icon: '🥈',
        badgeClass: 'rank-aprendiz',
        color: '#38bdf8',
        glow: 'rgba(56, 189, 248, 0.5)',
        minXp: 300,
        nextXp: 450,
        progressPercent: Math.round(((xp - 300) / 150) * 100)
      };
    } else {
      return {
        title: 'Novato',
        tagline: 'Comenzando el viaje de desarrollo',
        tier: 0,
        icon: '🥉',
        badgeClass: 'rank-novato',
        color: '#94a3b8',
        glow: 'rgba(148, 163, 184, 0.3)',
        minXp: 0,
        nextXp: 300,
        progressPercent: Math.round((xp / 300) * 100)
      };
    }
  });

  readonly currentLevel = computed(() => {
    return this.levels()[this.currentLevelIndex()];
  });

  constructor() {
    this.loadSavedState();
    this.initTimerForCurrentLevel();
  }

  selectLevel(index: number): void {
    if (index >= 0 && index < this.levels().length) {
      this.sound.playClick();
      this.pauseTimer();
      this.currentLevelIndex.set(index);
      this.initTimerForCurrentLevel();
      this.saveState();
    }
  }

  nextLevel(): void {
    if (this.currentLevelIndex() < this.levels().length - 1) {
      this.selectLevel(this.currentLevelIndex() + 1);
    }
  }

  prevLevel(): void {
    if (this.currentLevelIndex() > 0) {
      this.selectLevel(this.currentLevelIndex() - 1);
    }
  }

  toggleStep(levelId: number, stepId: number): void {
    this.sound.playClick();
    this.levels.update(all =>
      all.map(lvl => {
        if (lvl.id === levelId) {
          const updatedSteps = lvl.steps.map(s => (s.id === stepId ? { ...s, completed: !s.completed } : s));
          const allCompleted = updatedSteps.every(s => s.completed);
          return {
            ...lvl,
            steps: updatedSteps,
            completed: allCompleted ? true : lvl.completed
          };
        }
        return lvl;
      })
    );

    // If level became completed through all steps, trigger reward
    const current = this.levels().find(l => l.id === levelId);
    if (current && current.steps.every(s => s.completed) && !current.completed) {
      this.claimLevelReward(levelId);
    } else {
      this.saveState();
    }
  }

  claimLevelReward(levelId: number): void {
    let justCompleted = false;
    this.levels.update(all =>
      all.map(lvl => {
        if (lvl.id === levelId) {
          if (!lvl.completed) {
            justCompleted = true;
          }
          return {
            ...lvl,
            completed: true,
            steps: lvl.steps.map(s => ({ ...s, completed: true }))
          };
        }
        return lvl;
      })
    );

    if (justCompleted) {
      this.sound.playXpGain();
      this.confetti.triggerConfetti();

      // Check if this hit the grand finale
      const total = this.totalXp();
      if (total >= 600) {
        setTimeout(() => {
          this.sound.playLevelUp();
          this.confetti.triggerGrandCelebration();
        }, 500);
      }
    }
    this.saveState();
  }

  updateField(levelId: number, key: string, value: string): void {
    this.levels.update(all =>
      all.map(lvl => {
        if (lvl.id === levelId) {
          return {
            ...lvl,
            promptFields: lvl.promptFields.map(f => (f.key === key ? { ...f, value } : f))
          };
        }
        return lvl;
      })
    );
    this.saveState();
  }

  getCompiledPrompt(level: LevelData): string {
    let result = level.promptTemplate;
    level.promptFields.forEach(f => {
      const val = f.value.trim() ? f.value.trim() : `[${f.label.toLowerCase()}]`;
      if (f.key === 'gustos') {
        result = result.replace('[lo que nos gusta]', val);
      } else if (f.key === 'problema') {
        result = result.replace('[un problema real]', val);
      } else if (f.key === 'reglas') {
        result = result.replace('[reglas]', val);
      } else if (f.key === 'idea') {
        result = result.replace('[nuestra idea]', val);
      } else if (f.key === 'bug') {
        result = result.replace('[bug]', val);
      } else if (f.key === 'pitch') {
        result = result.replace('[nombre, misión y bug arreglado]', val);
      }
    });
    return result;
  }

  toggleBugFixedStamp(): void {
    this.sound.playSuccess();
    this.bugFixedStamp.set(!this.bugFixedStamp());
    this.saveState();
  }

  updateTeamName(name: string): void {
    this.team.update(t => ({ ...t, name }));
    this.saveState();
  }

  updateMember(index: number, name: string): void {
    this.team.update(t => {
      const members = [...t.members];
      members[index] = name;
      return { ...t, members };
    });
    this.saveState();
  }

  addMember(): void {
    this.team.update(t => {
      if (t.members.length < 6) {
        return { ...t, members: [...t.members, `Estudiante ${t.members.length + 1}`] };
      }
      return t;
    });
    this.saveState();
  }

  removeMember(index: number): void {
    this.team.update(t => {
      if (t.members.length > 2) {
        const members = t.members.filter((_, i) => i !== index);
        return { ...t, members };
      }
      return t;
    });
    this.saveState();
  }

  setStarPrompt(prompt: string): void {
    this.team.update(t => ({ ...t, starPrompt: prompt }));
    this.saveState();
  }

  setVotedTeam(name: string): void {
    this.votedTeam.set(name);
    this.sound.playClick();
    this.saveState();
  }

  // --- Sprint Timer Engine ---
  private initTimerForCurrentLevel(): void {
    const lvl = this.currentLevel();
    if (lvl) {
      this.activeTimerSeconds.set(lvl.durationSeconds);
      this.isTimerRunning.set(false);
    }
  }

  toggleTimer(): void {
    if (this.isTimerRunning()) {
      this.pauseTimer();
    } else {
      this.startTimer();
    }
  }

  startTimer(): void {
    this.sound.playClick();
    this.isTimerRunning.set(true);
    if (this.timerInterval) clearInterval(this.timerInterval);

    this.timerInterval = setInterval(() => {
      const current = this.activeTimerSeconds();
      if (current > 0) {
        this.activeTimerSeconds.set(current - 1);
        if (current <= 6 && current > 1) {
          this.sound.playTick();
        }
      } else {
        this.pauseTimer();
        this.sound.playBuzzer();
        if ('vibrate' in navigator) {
          navigator.vibrate?.([200, 100, 200]);
        }
      }
    }, 1000);
  }

  pauseTimer(): void {
    this.isTimerRunning.set(false);
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  resetTimer(): void {
    this.pauseTimer();
    this.sound.playClick();
    this.initTimerForCurrentLevel();
  }

  // --- 30s Pitch Timer Engine ---
  togglePitchTimer(): void {
    if (this.isPitchRunning()) {
      this.pausePitchTimer();
    } else {
      this.startPitchTimer();
    }
  }

  startPitchTimer(): void {
    this.sound.playClick();
    this.isPitchRunning.set(true);
    if (this.pitchInterval) clearInterval(this.pitchInterval);

    this.pitchInterval = setInterval(() => {
      const current = this.pitchTimerSeconds();
      if (current > 0) {
        this.pitchTimerSeconds.set(current - 1);
        if (current <= 5 && current > 1) {
          this.sound.playTick();
        }
      } else {
        this.pausePitchTimer();
        this.sound.playBuzzer();
        if ('vibrate' in navigator) {
          navigator.vibrate?.([400, 150, 400]);
        }
      }
    }, 1000);
  }

  pausePitchTimer(): void {
    this.isPitchRunning.set(false);
    if (this.pitchInterval) {
      clearInterval(this.pitchInterval);
      this.pitchInterval = null;
    }
  }

  resetPitchTimer(): void {
    this.pausePitchTimer();
    this.sound.playClick();
    this.pitchTimerSeconds.set(30);
  }

  formatTime(totalSeconds: number): string {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  // Persistence in LocalStorage for safe refresh without losing progress
  private saveState(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const payload = {
        currentLevelIndex: this.currentLevelIndex(),
        levels: this.levels(),
        team: this.team(),
        bugFixedStamp: this.bugFixedStamp(),
        votedTeam: this.votedTeam()
      };
      localStorage.setItem('gamedev_papel_state', JSON.stringify(payload));
    } catch {
      // Ignored if storage full or restricted
    }
  }

  private loadSavedState(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem('gamedev_papel_state');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.levels) this.levels.set(parsed.levels);
        if (parsed.team) this.team.set(parsed.team);
        if (typeof parsed.currentLevelIndex === 'number') this.currentLevelIndex.set(parsed.currentLevelIndex);
        if (typeof parsed.bugFixedStamp === 'boolean') this.bugFixedStamp.set(parsed.bugFixedStamp);
        if (typeof parsed.votedTeam === 'string') this.votedTeam.set(parsed.votedTeam);
      }
    } catch {
      // Fallback to default
    }
  }

  resetAll(): void {
    this.sound.playClick();
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('gamedev_papel_state');
    }
    // reload defaults
    window.location.reload();
  }
}
