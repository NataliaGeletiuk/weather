import {applyMiddleware, legacy_createStore as createStore} from "redux";
import {thunk} from "redux-thunk";
import logger from "redux-logger";
import {rootReducer} from "../reducers/rootReducer.js";

// type State = {
//     weatherInfo: Object,
//     message: string
// }

// const initialState = { // стартовое состояние сейчас убрали тк раскидали его по 2 други редусерам
//     weatherInfo:{},
//     message:'Enter city name'
// }

export const store = createStore(rootReducer, applyMiddleware(thunk, logger))