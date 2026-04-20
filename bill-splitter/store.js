import { configureStore } from '@reduxjs/toolkit';
import friendsReducer from './features/friendsSlice';

export const store = configureStore({
  reducer: {
    friendsState: friendsReducer,
  },
});
