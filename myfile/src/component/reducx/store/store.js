import { legacy_createStore } from "redux"
import myReducer from "../reducer/reducer"
import logger from "redux-logger";
import { applyMiddleware } from "redux"
const myStore = legacy_createStore(myReducer, applyMiddleware(logger))
export default myStore