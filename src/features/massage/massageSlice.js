import {createSlice} from "@reduxjs/toolkit";

const massageSlice = createSlice({
    name: 'message',
    initialState: 'Enter city name',
    reducers: {
        setMessage: (state, action) => action.payload
    }
});

export const {setMessage} = massageSlice.actions;
export default massageSlice.reducer;