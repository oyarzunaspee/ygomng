import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { TabType } from "#root/types/filter";

interface FilterTabNavState {
  value: TabType
}

const initialState: FilterTabNavState = { value: "volumes" }

const filterTabNavSlice = createSlice({
  name: "filterTabNav",
  initialState,
  reducers: {
    changeFilterTab(state, action: PayloadAction<TabType>) {
      state.value = action.payload
    }
  }
})

export const { changeFilterTab } = filterTabNavSlice.actions
export default filterTabNavSlice.reducer