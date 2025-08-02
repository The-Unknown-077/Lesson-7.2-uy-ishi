import { createSlice } from '@reduxjs/toolkit'

export const cardSlice = createSlice({
  name: 'counter',
  initialState: {
    card: localStorage.getItem('card') ? JSON.parse(localStorage.getItem('card')) : []
  },
  reducers: {
    add: (state, action) => {
      state.card = [...state.card, action.payload];
      localStorage.setItem('card', JSON.stringify(state.card));
    },
    remove: (state, action) => {
      state.card = state.card.filter(item => item.id !== action.payload);
      localStorage.setItem('card', JSON.stringify(state.card));
    }

  }
})

export const { add, remove } = cardSlice.actions

export default cardSlice.reducer