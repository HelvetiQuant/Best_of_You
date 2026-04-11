/**
 * React Hook per Adaptive Difficulty Engine
 * Fornisce interfaccia semplice per analisi comportamentale in tempo reale
 */

import { useState, useCallback, useRef } from 'react';
import { 
  adaptiveEngine, 
  AdaptiveDifficultyEngine, 
  SessionMetrics,
  DifficultyAdjustment 
} from '../services/adaptiveEngine';

interface UseAdaptiveReturn {
  currentLevel: number;
  isStruggling: boolean;
  isFrustrated: boolean;
  isBored: boolean;
  suggestion: {
    type: 'hint' | 'break' | 'simplify' | 'challenge' | null;
    message: string;
  };
  recordResponse: (correct: boolean, responseTimeMs: number) => void;
  recordHelpRequest: () => void;
  completeSession: () => DifficultyAdjustment | null;
  reset: () => void;
}

export function useAdaptive(initialLevel: number = 1): UseAdaptiveReturn {
  const engineRef = useRef(new AdaptiveDifficultyEngine(initialLevel));
  
  const [metrics, setMetrics] = useState<SessionMetrics>({
    responseTimes: [],
    errorCount: 0,
    helpRequests: 0,
    completionTime: 0,
    wordErrors: new Map(),
    consecutiveSuccesses: 0,
    consecutiveErrors: 0,
  });

  const [emotionalState, setEmotionalState] = useState<'normal' | 'struggling' | 'frustrated' | 'bored'>('normal');
  const [sessionStartTime] = useState(Date.now());

  const recordResponse = useCallback((correct: boolean, responseTimeMs: number) => {
    setMetrics(prev => {
      const newMetrics = {
        ...prev,
        responseTimes: [...prev.responseTimes, responseTimeMs],
        errorCount: correct ? prev.errorCount : prev.errorCount + 1,
        consecutiveSuccesses: correct ? prev.consecutiveSuccesses + 1 : 0,
        consecutiveErrors: correct ? 0 : prev.consecutiveErrors + 1,
      };

      // Analisi in tempo reale
      const state = engineRef.current.analyzeRealtime(
        newMetrics.responseTimes.length,
        newMetrics.errorCount,
        responseTimeMs
      );
      setEmotionalState(state);

      return newMetrics;
    });
  }, []);

  const recordHelpRequest = useCallback(() => {
    setMetrics(prev => ({
      ...prev,
      helpRequests: prev.helpRequests + 1,
    }));
  }, []);

  const completeSession = useCallback((): DifficultyAdjustment | null => {
    const finalMetrics: SessionMetrics = {
      ...metrics,
      completionTime: Date.now() - sessionStartTime,
    };

    const adjustment = engineRef.current.analyzeSession(finalMetrics);
    engineRef.current.updateProfile(finalMetrics, adjustment);

    return adjustment;
  }, [metrics, sessionStartTime]);

  const reset = useCallback(() => {
    setMetrics({
      responseTimes: [],
      errorCount: 0,
      helpRequests: 0,
      completionTime: 0,
      wordErrors: new Map(),
      consecutiveSuccesses: 0,
      consecutiveErrors: 0,
    });
    setEmotionalState('normal');
  }, []);

  const suggestion = emotionalState !== 'normal' 
    ? engineRef.current.suggestHelpStrategy(emotionalState)
    : { type: null, message: '' };

  return {
    currentLevel: engineRef.current.getCurrentLevel(),
    isStruggling: emotionalState === 'struggling',
    isFrustrated: emotionalState === 'frustrated',
    isBored: emotionalState === 'bored',
    suggestion,
    recordResponse,
    recordHelpRequest,
    completeSession,
    reset,
  };
}
