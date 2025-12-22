

// type State = {
//     weatherInfo: Object,
//     message: string
// }

// const initialState = { // стартовое состояние сейчас убрали тк раскидали его по 2 други редусерам
//     weatherInfo:{},
//     message:'Enter city name'
// }

import {configureStore} from "@reduxjs/toolkit";
import weatherInfo from "../features/weatherInfo/weatherInfoSlice.js";
import message from "../features/massage/massageSlice.js";

export const store = configureStore( {
    reducer:{
        weatherInfo, message
    }
})