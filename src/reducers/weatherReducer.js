import {SET_MESSAGE, SET_WEATHER} from "../actions/weatherAction.js";

// type State = {
//     weatherInfo: Object,
// }

export const weatherReducer = (state = {}, action) => {
    switch (action.type) {
        case SET_WEATHER:
            return  action.payload;
        default:
            return state;

    }
}