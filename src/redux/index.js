import { configureStore } from "@reduxjs/toolkit";
import card from "./features/cardSlice"

export default configureStore({
  reducer: {
    card,

  },
});
