import {createSlice} from "@reduxjs/toolkit";

const weatherInfoSlice = createSlice ({
    name: 'weatherInfo',
    initialState: {},
    reducers: {
        setWeather: (state, action) => action.payload
    }
});

export const {setWeather} = weatherInfoSlice.actions;
export default weatherInfoSlice.reducer;