import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { FiltersByTab } from "../../pages/filter/types";

type CachedPayload = {
  tab: keyof FiltersByTab;
  query: string;
};

interface CachedFiltersByTab {
  value: FiltersByTab;
}

const DefaultCachedFilters = {
  volumes: "",
  chapters: "",
  pages: ""
}

const initialState = {
  value: DefaultCachedFilters
} satisfies CachedFiltersByTab as CachedFiltersByTab

const cachedFiltersByTabSlice = createSlice({
  name: "cachedFiltersByTab",
  initialState,
  reducers: {
    updateCachedFilters(state, action: PayloadAction<CachedPayload>) {
      state.value[action.payload.tab] = action.payload.query
    },
    clearCachedFilters(state) {
      state.value = DefaultCachedFilters
    }
  }
})

export const { updateCachedFilters, clearCachedFilters } = cachedFiltersByTabSlice.actions
export default cachedFiltersByTabSlice.reducer