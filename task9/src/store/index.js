import { createStore, applyMiddleware, combineReducers } from "redux";
import createSagaMiddleware from "redux-saga";
import doctorsReducer from "../reducers/doctors";
import appointmentsReducer from "../reducers/appointments";
import rootSaga from "./rootSaga";

const saga = createSagaMiddleware();

const rootReducer = combineReducers({
  doctors: doctorsReducer,
  appointments: appointmentsReducer,
});

const store = createStore(rootReducer, applyMiddleware(saga));
saga.run(rootSaga);

export default store;
