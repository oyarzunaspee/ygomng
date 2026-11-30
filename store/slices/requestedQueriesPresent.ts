import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RequestedQueriesPresentState {
  value: boolean;
}

const initialState = { value: false } satisfies RequestedQueriesPresentState as RequestedQueriesPresentState

const requestedQueriesPresentSlice = createSlice({
  name: "requestedQueriesPresent",
  initialState,
  reducers: {
    updateRequestedQueriesState(state, action: PayloadAction<boolean>) {
      state.value = action.payload
    }
  }
})

export const { updateRequestedQueriesState } = requestedQueriesPresentSlice.actions
export default requestedQueriesPresentSlice.reducer