# Testing Adaptive Difficulty Engine

## Panoramica

L'**Adaptive Difficulty Engine** è stato integrato nella GameScreen. Questo sistema:

- Monitora tempi di risposta e errori in tempo reale
- Rileva stati emotivi: `frustrated`, `struggling`, `bored`
- Suggerisce interventi appropriati
- Registra performance per adattamento a lungo termine

---

## Come Testare

### 1. Test Rilevamento Frustrazione

**Scenario**: Commettere errori ripetuti velocemente

**Passaggi**:
1. Avvia una frase qualsiasi
2. Tocca **3 parole sbagliate** consecutivamente (velocemente, <2s tra una e l'altra)
3. **Risultato atteso**: Banner arancione appare con "Prenditi una pausa"

**Indicatore visivo**:
```
🟠 Prenditi una pausa
   Prendiamo una piccola pausa?
```

---

### 2. Test Rilevamento Difficoltà

**Scenario**: Commettere 2 errori con tempi lunghi

**Passaggi**:
1. Avvia frase
2. Sbaglia 2 parole
3. Aspetta >5 secondi tra i tentativi
4. **Risultato atteso**: Banner giallo con "Suggerimento"

**Indicatore visivo**:
```
💡 Suggerimento
   Guarda la parola evidenziata
```

---

### 3. Test Rilevamento Noia

**Scenario**: Completare molto velocemente e correttamente

**Passaggi**:
1. Avvia frase semplice (livello 1)
2. Tocca **3 parole corrette** molto velocemente (<1s ciascuna)
3. **Risultato atteso**: Banner viola con "Sfida!"

**Indicatore visivo**:
```
🚀 Sfida!
   Pronto per una sfida più difficile?
```

---

### 4. Test Registrazione Sessione

**Scenario**: Completare una frase e verificare log

**Passaggi**:
1. Apri DevTools (F12) → Console
2. Completa una frase
3. **Risultato atteso**: Log in console:
```
Livello mantenuto: No significant pattern detected
// oppure
Livello aumentato a: 2
// oppure
Livello diminuito a: 1
```

---

## File Creati per Feature B

| File | Scopo |
|------|-------|
| `src/services/adaptiveEngine.ts` | Core engine logic |
| `src/hooks/useAdaptive.ts` | React hook integration |
| `src/components/AdaptiveFeedback.tsx` | UI feedback banner |
| `src/screens/GameScreen.tsx` | ✅ Aggiornato con integrazione |

---

## Metriche Tracciate

Durante ogni sessione il sistema traccia:

```typescript
interface SessionMetrics {
  responseTimes: number[];        // ms per ogni risposta
  errorCount: number;             // totale errori
  helpRequests: number;           // click su ?
  completionTime: number;         // tempo totale
  wordErrors: Map<string, number>; // errori per parola
  consecutiveSuccesses: number;     // serie successi
  consecutiveErrors: number;      // serie errori
}
```

---

## Algoritmo Decisionale

```
IF errori_consecutivi >= 3 AND richieste_aiuto >= 2
   → Azione: DECREASE level (frustrazione)

IF tempo_risposta < 70%_baseline AND errori < 20% AND aiuto = 0
   → Azione: INCREASE level (mastery)

ELSE
   → Azione: MAINTAIN level
```

---

## Flusso Dati

```
┌─────────────────┐
│  Utente tocca   │
│   parola        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐     ┌──────────────────┐
│ Calcola tempo   │────▶│  recordResponse  │
│ risposta        │     │  (useAdaptive)   │
└─────────────────┘     └────────┬─────────┘
                                  │
                                  ▼
                         ┌──────────────────┐
                         │ Adaptive Engine  │
                         │  Analisi stato   │
                         └────────┬─────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
                    ▼             ▼             ▼
              ┌─────────┐   ┌─────────┐   ┌─────────┐
              │Normal   │   │Struggle │   │Frustrated
              └────┬────┘   └────┬────┘   └────┬────┘
                   │             │             │
                   ▼             ▼             ▼
              ┌─────────┐   ┌─────────┐   ┌─────────┐
              │ Nessuna │   │ Banner  │   │ Banner  │
              │  azione │   │ giallo  │   │ arancione│
              └─────────┘   └─────────┘   └─────────┘
```

---

## Prossimi Passi (Se B OK)

### Fase A - Completa:
1. **Predictive Help System** - Anticipare difficoltà prima che avvengano
2. **Emotional Regulation Support** - Calm-down kit con respiro guidato

### Fase C - Dashboard:
3. **Parent/Therapist Dashboard** - Visualizzare metriche e progressi

---

## Comandi per Testare

```bash
cd autism_app
npm install  # se non fatto
npx expo start --web
```

Poi segui gli scenari di test sopra descritti.

---

## Troubleshooting

### Banner non appare
- Verifica console per errori
- Controlla che `recordResponse` sia chiamato
- Assicurati che i tempi siano realistici (non troppo veloci)

### Rilevamento troppo sensibile
- Modifica `frustrationThreshold` in `adaptiveEngine.ts`
- Aumenta da 3 a 4 errori consecutivi

### Rilevamento troppo lento
- Diminuisci soglie in `analyzeRealtime()`
- Controlla `baselineResponseTime` iniziale (3s)

---

*Documento testi: 10 Aprile 2026*
*Feature: B - Adaptive Difficulty Engine*
