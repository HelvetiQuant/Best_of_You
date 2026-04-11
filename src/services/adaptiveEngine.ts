/**
 * Adaptive Difficulty Engine
 * Analizza comportamento utente in tempo reale e ajusta difficoltà
 * Basato su ricerca: AI adattiva riduce frustrazione e migliora learning
 */

export interface SessionMetrics {
  responseTimes: number[];        // Tempi risposta in ms
  errorCount: number;             // Numero errori
  helpRequests: number;           // Richieste aiuto
  completionTime: number;         // Tempo totale sessione (ms)
  wordErrors: Map<string, number>; // Errori per parola specifica
  consecutiveSuccesses: number;     // Serie successi
  consecutiveErrors: number;      // Serie errori
}

export interface DifficultyAdjustment {
  action: 'increase' | 'decrease' | 'maintain';
  reason: string;
  newLevel?: number;
  confidence: number;  // 0-1, affidabilità della predizione
}

export interface AdaptiveProfile {
  currentLevel: number;
  baselineResponseTime: number;    // Tempo medio di riferimento
  frustrationThreshold: number;    // Soglia per rilevare frustrazione
  successStreak: number;           // Serie successi corrente
  errorStreak: number;             // Serie errori corrente
  sessionCount: number;          // Numero sessioni completate
}

class AdaptiveDifficultyEngine {
  private profile: AdaptiveProfile;
  private readonly MAX_LEVEL = 5;
  private readonly MIN_LEVEL = 1;

  constructor(initialLevel: number = 1) {
    this.profile = {
      currentLevel: initialLevel,
      baselineResponseTime: 3000,    // 3 secondi default
      frustrationThreshold: 3,       // 3 errori consecutivi
      successStreak: 0,
      errorStreak: 0,
      sessionCount: 0,
    };
  }

  /**
   * Analizza metriche sessione e decide se modificare difficoltà
   */
  analyzeSession(metrics: SessionMetrics): DifficultyAdjustment {
    const avgResponseTime = this.calculateAverage(metrics.responseTimes);
    const errorRate = metrics.errorCount / (metrics.responseTimes.length || 1);
    
    // Calcola velocità risposta relativa al baseline
    const speedRatio = avgResponseTime / this.profile.baselineResponseTime;
    
    // Pattern frustrazione: errori consecutivi + richieste aiuto
    const isFrustrated = metrics.errorCount >= this.profile.frustrationThreshold && 
                        metrics.helpRequests >= 2;
    
    // Pattern mastery: veloce, pochi errori, no aiuto
    const isMastering = speedRatio < 0.7 && 
                       errorRate < 0.2 && 
                       metrics.helpRequests === 0 &&
                       metrics.responseTimes.length >= 3;

    // Decidi azione
    if (isFrustrated && this.profile.currentLevel > this.MIN_LEVEL) {
      return {
        action: 'decrease',
        reason: 'Frustration detected: high errors + help requests',
        newLevel: this.profile.currentLevel - 1,
        confidence: 0.85,
      };
    }

    if (isMastering && this.profile.currentLevel < this.MAX_LEVEL) {
      return {
        action: 'increase',
        reason: 'Mastery detected: fast responses, low errors',
        newLevel: this.profile.currentLevel + 1,
        confidence: 0.9,
      };
    }

    // Mantieni livello ma aggiorna baseline se necessario
    if (this.profile.sessionCount > 5) {
      this.profile.baselineResponseTime = 
        (this.profile.baselineResponseTime * 0.8) + (avgResponseTime * 0.2);
    }

    return {
      action: 'maintain',
      reason: 'No significant pattern detected',
      confidence: 0.5,
    };
  }

  /**
   * Analisi in tempo reale durante il gioco
   */
  analyzeRealtime(
    currentWordIndex: number,
    errorCount: number,
    lastResponseTime: number
  ): 'normal' | 'struggling' | 'frustrated' | 'bored' {
    const fastThreshold = this.profile.baselineResponseTime * 0.5;
    const slowThreshold = this.profile.baselineResponseTime * 1.5;

    // Rileva frustrazione
    if (errorCount >= 2 && lastResponseTime > slowThreshold) {
      this.profile.errorStreak++;
      if (this.profile.errorStreak >= 2) return 'frustrated';
      return 'struggling';
    }

    // Rileva noia (troppo veloce, molto preciso)
    if (lastResponseTime < fastThreshold && errorCount === 0) {
      this.profile.successStreak++;
      if (this.profile.successStreak >= 3) return 'bored';
      return 'normal';
    }

    // Reset streaks
    this.profile.errorStreak = 0;
    this.profile.successStreak = 0;
    return 'normal';
  }

  /**
   * Suggerisci strategia di aiuto basata sullo stato
   */
  suggestHelpStrategy(state: 'struggling' | 'frustrated' | 'bored'): {
    type: 'hint' | 'break' | 'simplify' | 'challenge';
    message: string;
  } {
    switch (state) {
      case 'frustrated':
        return {
          type: 'break',
          message: 'Prendiamo una piccola pausa?',
        };
      case 'struggling':
        return {
          type: 'hint',
          message: 'Guarda la parola evidenziata',
        };
      case 'bored':
        return {
          type: 'challenge',
          message: 'Pronto per una sfida più difficile?',
        };
    }
  }

  /**
   * Aggiorna profilo dopo sessione completata
   */
  updateProfile(metrics: SessionMetrics, adjustment: DifficultyAdjustment): void {
    this.profile.sessionCount++;
    
    if (adjustment.newLevel !== undefined) {
      this.profile.currentLevel = adjustment.newLevel;
    }

    // Reset streaks
    this.profile.successStreak = 0;
    this.profile.errorStreak = 0;

    // Calibra baseline dopo 10 sessioni
    if (this.profile.sessionCount === 10) {
      const avgTime = this.calculateAverage(metrics.responseTimes);
      this.profile.baselineResponseTime = avgTime;
    }
  }

  /**
   * Ottieni frasi appropriate per il livello corrente
   */
  getRecommendedDifficulty(): { min: number; max: number } {
    // Permetti frasi di livello corrente e uno sopra/sotto
    return {
      min: Math.max(this.MIN_LEVEL, this.profile.currentLevel - 1),
      max: Math.min(this.MAX_LEVEL, this.profile.currentLevel + 1),
    };
  }

  /**
   * Report per genitore/terapeuta
   */
  generateReport(): {
    currentLevel: number;
    sessionsCompleted: number;
    averageResponseTime: number;
    recommendations: string[];
  } {
    const recommendations: string[] = [];

    if (this.profile.currentLevel === 1 && this.profile.sessionCount > 5) {
      recommendations.push('Considerare supporto aggiuntivo');
    }

    if (this.profile.currentLevel === this.MAX_LEVEL) {
      recommendations.push('Pronto per contenuti avanzati');
    }

    return {
      currentLevel: this.profile.currentLevel,
      sessionsCompleted: this.profile.sessionCount,
      averageResponseTime: Math.round(this.profile.baselineResponseTime),
      recommendations,
    };
  }

  private calculateAverage(values: number[]): number {
    if (values.length === 0) return 0;
    return values.reduce((a, b) => a + b, 0) / values.length;
  }

  getCurrentLevel(): number {
    return this.profile.currentLevel;
  }
}

export const adaptiveEngine = new AdaptiveDifficultyEngine();
export default AdaptiveDifficultyEngine;
