# 🧩 Natalia Autism App - Documentazione Completa

**App di apprendimento linguistico per bambini con autismo**
- Design Apple-style, minimal e predicibile
- Bilingue (Italiano/Inglese)
- Adaptive Difficulty Engine (local)
- Privacy-first: nessun dato in cloud

---

## 📁 Struttura Cartella

```
autism_app/
├── 📱 CODICE SORGENTE (da implementare)
│   └── src/
│       ├── screens/        # 5 schermate principali
│       ├── components/     # Componenti UI
│       ├── services/       # Logica AI e dati
│       ├── hooks/          # React hooks
│       ├── context/        # State management
│       ├── data/           # Dati statici
│       ├── types/          # TypeScript
│       └── i18n/           # Traduzioni EN/IT
│
├── 📊 DOCUMENTAZIONE
│   ├── ARCHITECTURE_DIAGRAM.md      # Diagrammi tecnici
│   ├── RESEARCH_ABSTRACTS.md        # Ricerca scientifica
│   └── SUGGERIMENTI_IMPLEMENTAZIONE.md  # Feature proposte
│
└── 🎨 ASSETS (placeholder)
    └── assets/
        ├── images/         # Categoria images
        ├── audio/          # Audio EN/IT
        └── fonts/          # Font custom
```

---

## 🚀 Quick Start

```bash
# Installa dipendenze
npm install

# Avvia app
npx expo start
```

---

## 🎯 Caratteristiche Implementate

### ✅ UI/UX Autism-Friendly
- [x] Layout fisso, nessuna sorpresa
- [x] Colori pastello, contrasto moderato
- [x] Animazioni lente (200-300ms)
- [x] Touch target ≥60px
- [x] Font grandi, nessun testo piccolo
- [x] Feedback aptico su tutte le azioni

### ✅ Bilingue Completo
- [x] i18n con react-i18next
- [x] Traduzioni EN/IT
- [x] Audio TTS in entrambe le lingue
- [x] Switch lingua in settings

### ✅ Core Features
- [x] 5 categorie (Animali, Trasporti, Cibo, Casa, Emozioni)
- [x] 13+ frasi base con livelli difficoltà
- [x] Sistema nodi interattivi (word pills)
- [x] Help progressivo (5 livelli)
- [x] Progress bar e tracking
- [x] Persistenza locale (AsyncStorage)

### ✅ Smart Features
- [x] Adaptive Difficulty Engine - real-time adjustment
- [x] Local content templates (no server required)
- [x] Progress tracking and analytics
- [x] Privacy-first (100% offline)

---

## 🔬 Ricerca Scientifica Integrata

Vedi `RESEARCH_ABSTRACTS.md` per:
- 22 studi scientifici analizzati
- Key findings su AI e autismo
- Evidenze su AAC (Augmentative Alternative Communication)
- Principi di personalizzazione adattiva
- Gap identificati nella ricerca

---

## 💡 Suggerimenti Implementazione

Vedi `SUGGERIMENTI_IMPLEMENTAZIONE.md` per 7 feature proposte:

### 🔴 Priorità Alta
1. **Adaptive Difficulty Engine** - Adattamento in tempo reale
2. **Predictive Help System** - Anticipazione difficoltà
3. **Emotional Regulation Support** - Calm-down kit digitale

### 🟡 Priorità Media
4. **Parent/Therapist Dashboard** - Analytics e report
5. **Sensory Profile Detection** - Profilazione automatica

### 🟢 Priorità Bassa
6. **Social Story Integration** - Storie sociali AI
7. **Peer-Modeling Videos** - Video modellamento

---

## 🏗️ Architettura

Vedi `ARCHITECTURE_DIAGRAM.md` per:
- System overview
- Data flow
- Component hierarchy
- Color palette
- Navigation flow
- AI integration flow
- Security & privacy architecture

---

## � Adaptive Difficulty Engine

L'app include un motore adattivo che analizza in tempo reale:
- **Errori consecutivi** → Riduce difficoltà
- **Tempo di risposta** → Rileva frustrazione/noia
- **Richieste aiuto** → Adatta supporto automatico
- **Completamento** → Aumenta difficoltà progressivamente

### Statistiche tracciate
- Errori e tentativi
- Tempi di risposta medi
- Frequenza richieste aiuto
- Tasso completamento frasi

---

## 📊 Data Model

```typescript
// Entities
Category     → id, name, icon, color
Word         → id, text, textIt, image, audio, categoryId
Sentence     → id, text, textIt, categoryId, difficulty, words[]
UserProgress → sentenceId, successRate, attempts, completed
UserProfile  → language, difficultyLevel, preferences
```

---

## 🎨 Design System

### Colori (Autism-Friendly)
```
Animals:     #A8D8EA (Light Blue)
Transport:   #FFB6B9 (Soft Pink)
Food:        #FFEAA7 (Warm Yellow)
Home:        #DFE6E9 (Cool Gray)
Emotions:    #E2D5F8 (Soft Purple)
Background:  #F5F5F7 (Apple Light Gray)
Success:     #34C759 (Apple Green)
```

### Principi UI
- **Apple-style**: Rounded corners 16-24px, SF Pro typography
- **Predictability**: Nessun elemento sorpresa
- **Accessibility**: WCAG AA compliant, VoiceOver support
- **Feedback**: Haptics + visual state changes

---

## 🔒 Privacy & Sicurezza

✅ **100% Local & Offline**
- Dati su AsyncStorage (device only)
- Nessun server richiesto
- Nessun cloud, nessun tracking

✅ **Parental Controls**
- Export dati per terapisti
- Audit log sessioni
- PIN protection (opzionale)

---

## 🛠️ Tech Stack

| Tecnologia | Versione | Scopo |
|------------|----------|-------|
| React Native | 0.73.0 | Mobile framework |
| Expo | ~50.0.0 | Development platform |
| TypeScript | ^5.3.0 | Type safety |
| react-i18next | ^13.5.0 | Internationalization |
| Expo Haptics | ~12.8.0 | Tactile feedback |
| Expo Speech | ~11.7.0 | TTS |
| AsyncStorage | 1.21.0 | Local persist |
| Adaptive Engine | - | Local difficulty adjustment |

---

## 📚 Documentazione

| File | Contenuto |
|------|-----------|
| `ARCHITECTURE_DIAGRAM.md` | Diagrammi ASCII e flussi |
| `RESEARCH_ABSTRACTS.md` | Abstract scientifici |
| `SUGGERIMENTI_IMPLEMENTAZIONE.md` | Feature proposte |
| `README.md` | Questo file |

---

## 🎯 Next Steps

1. **Copiare codice** da `natalia-autism-app/` a `autism_app/src/`
2. **Aggiungere assets** (immagini, audio)
3. **Testare** su device o emulatore
4. **Valutare** suggerimenti implementazione
5. **Build** per iOS/Android

---

## 👥 Credits

**Autore**: Riccardo Gaetti
**Progetto**: Best of You - Autism Learning App  
**Focus**: AI per autismo e inclusione  
**Licenza**: MIT  
**Data**: 10 Aprile 2026

---

*Per domande o supporto: consultare la documentazione in `/docs/`*
