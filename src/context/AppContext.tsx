import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, UserProgress } from '../types';
import { categories, sentences, words } from '../data/seedData';

interface AppState {
  profile: UserProfile;
  progress: UserProgress[];
  categories: typeof categories;
  sentences: typeof sentences;
  words: typeof words;
  currentCategory: typeof categories[0] | null;
  currentSentence: typeof sentences[0] | null;
}

type AppAction =
  | { type: 'SET_PROFILE'; payload: Partial<UserProfile> }
  | { type: 'UPDATE_PROGRESS'; payload: UserProgress }
  | { type: 'SET_CURRENT_CATEGORY'; payload: typeof categories[0] | null }
  | { type: 'SET_CURRENT_SENTENCE'; payload: typeof sentences[0] | null }
  | { type: 'LOAD_STATE'; payload: Partial<AppState> };

const initialState: AppState = {
  profile: {
    language: 'en',
    difficultyLevel: 1,
    preferredHelpLevel: 2,
    soundEnabled: true,
    hapticsEnabled: true,
  },
  progress: [],
  categories,
  sentences,
  words,
  currentCategory: null,
  currentSentence: null,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_PROFILE':
      return { ...state, profile: { ...state.profile, ...action.payload } };
    case 'UPDATE_PROGRESS': {
      const existingIndex = state.progress.findIndex(
        p => p.sentenceId === action.payload.sentenceId
      );
      let newProgress;
      if (existingIndex >= 0) {
        newProgress = [...state.progress];
        newProgress[existingIndex] = action.payload;
      } else {
        newProgress = [...state.progress, action.payload];
      }
      return { ...state, progress: newProgress };
    }
    case 'SET_CURRENT_CATEGORY':
      return { ...state, currentCategory: action.payload };
    case 'SET_CURRENT_SENTENCE':
      return { ...state, currentSentence: action.payload };
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    loadPersistedState();
  }, []);

  useEffect(() => {
    persistState();
  }, [state.profile, state.progress]);

  const loadPersistedState = async () => {
    try {
      const [profileData, progressData] = await Promise.all([
        AsyncStorage.getItem('profile'),
        AsyncStorage.getItem('progress'),
      ]);

      const payload: Partial<AppState> = {};
      if (profileData) payload.profile = JSON.parse(profileData);
      if (progressData) payload.progress = JSON.parse(progressData);

      if (Object.keys(payload).length > 0) {
        dispatch({ type: 'LOAD_STATE', payload });
      }
    } catch (error) {
      console.error('Error loading state:', error);
    }
  };

  const persistState = async () => {
    try {
      await Promise.all([
        AsyncStorage.setItem('profile', JSON.stringify(state.profile)),
        AsyncStorage.setItem('progress', JSON.stringify(state.progress)),
      ]);
    } catch (error) {
      console.error('Error persisting state:', error);
    }
  };

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
