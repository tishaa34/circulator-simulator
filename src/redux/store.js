import { configureStore } from '@reduxjs/toolkit';
import diagramReducer from './diagramSlice';

export const store = configureStore({
  reducer: {
    diagram: diagramReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE']
      }
    })
});
