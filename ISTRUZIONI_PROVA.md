# 🚀 Istruzioni per Provare l'App

## Prerequisiti

- Node.js 18+ installato
- npm o yarn
- (Opzionale) Expo Go app sul telefono per testing

---

## Installazione

### 1. Installa le dipendenze

```bash
cd autism_app
npm install
```

**Nota**: L'installazione può richiedere 2-3 minuti. Ignora i warning su pacchetti deprecati.

---

### 2. Avvia in Modalità Web (più semplice)

```bash
npx expo start --web
```

L'app si aprirà automaticamente nel browser su `http://localhost:19006`

---

### 3. Oppure su Dispositivo Mobile

#### Opzione A: Expo Go (consigliato)
1. Installa **Expo Go** sul tuo telefono (App Store / Play Store)
2. Avvia: `npx expo start`
3. Scannerizza il QR code con l'app Expo Go

#### Opzione B: Emulatore Android
```bash
npx expo start --android
```

#### Opzione C: iOS Simulator (solo Mac)
```bash
npx expo start --ios
```

---

## 🎯 Cosa Puoi Testare

### ✅ Funzionalità Base
1. **Home Screen** - 5 categorie con colori pastello
2. **Select Screen** - Frasi disponibili per categoria
3. **Game Screen** - Tocca le parole nell'ordine corretto
4. **Success Screen** - Animazione celebrazione
5. **Settings** - Cambia lingua (EN/IT), difficoltà, haptics

### ✅ Features Speciali
- **Haptics**: Vibrazione su ogni tocco
- **TTS**: Audio in italiano e inglese
- **Progress Tracking**: Le frasi completate mostrano ✓
- **Persistenza**: I progressi vengono salvati localmente

---

## 🐛 Troubleshooting

### Errore: "Cannot find module"
```bash
# Pulisci e reinstalla
rm -rf node_modules
npm install
```

### Errore: "Metro bundler error"
```bash
# Resetta cache
npx expo start -c
```

### Audio non funziona
- Verifica che il volume sia attivo
- Su browser: permetti autoplay audio

### Haptics non funzionano
- Su web: i haptics funzionano solo su dispositivo reale
- Testa su telefono con Expo Go

---

## 📱 Flusso Test Consigliato

1. **Apri app** → Vedi Home con 5 categorie
2. **Tocca "Animali"** → Vedi lista frasi
3. **Seleziona prima frase** → Vedi Game Screen
4. **Tocca parole nell'ordine corretto** → Progress bar avanza
5. **Completa frase** → Vedi Success Screen
6. **Prova Settings** → Cambia lingua in Italiano
7. **Riprova** → Verifica che la lingua sia cambiata

---

## 🔧 Sviluppo Continuo

Per modificare il codice:
1. Modifica file in `src/`
2. L'app si aggiorna automaticamente (hot reload)
3. Vedi errori nel terminale

---

## 📊 Struttura File

```
autism_app/
├── src/
│   ├── screens/       # 5 schermate
│   ├── components/    # Componenti UI
│   ├── context/       # Stato globale
│   ├── data/          # Dati EN/IT
│   ├── i18n/          # Traduzioni
│   ├── types/         # TypeScript
│   └── services/      # [Vuoto - per DONNA MCP]
├── docs/              # Documentazione
└── package.json       # Configurazione
```

---

## ❓ Domande?

Consulta:
- `README.md` - Panoramica progetto
- `docs/ARCHITECTURE_DIAGRAM.md` - Architettura tecnica
- `docs/SUGGERIMENTI_IMPLEMENTAZIONE.md` - Feature future

---

**Pronto a provarla?** Esegui `cd autism_app && npm install && npx expo start --web`

Buon testing! 🧩
