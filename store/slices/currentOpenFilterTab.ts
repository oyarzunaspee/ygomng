import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { TabType } from "../../pages/filter/types";

interface CurrentOpenFilterTabState {
  value: TabType;
}

const initialState = { value: "chapters" } satisfies CurrentOpenFilterTabState as CurrentOpenFilterTabState

const currentOpenFilterTabSlice = createSlice({
  name: "currentOpenFilterTab",
  initialState,
  reducers: {
    changeFilterTab(state, action: PayloadAction<TabType>) {
      state.value = action.payload
    }
  }
})

export const { changeFilterTab } = currentOpenFilterTabSlice.actions
export default currentOpenFilterTabSlice.reducer