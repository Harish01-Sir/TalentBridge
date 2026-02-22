import { createSlice } from "@reduxjs/toolkit";

const savedFromStorage = JSON.parse(localStorage.getItem("collection")) || [];

export const collectionSlice = createSlice({
  name: "collection",
  initialState: {
    items: savedFromStorage,
  },
  reducers: {
    addToCollection: (state, action) => {
      const job = action.payload;
      console.log(job, "jobfromslice");

      const alreadySaved = state.items.find((j) => j.id === action.payload.id);

      if (!alreadySaved) {
        state.items.push(job);
        localStorage.setItem("collection", JSON.stringify(state.items));
      }
    },
    removeFromCollection: (state, action) => {
      state.items = state.items.filter((j) => j.id !== action.payload);
      localStorage.setItem("collection", JSON.stringify(state.items));
    },
  },
});

export const { addToCollection, removeFromCollection } =
  collectionSlice.actions;

export default collectionSlice.reducer;
