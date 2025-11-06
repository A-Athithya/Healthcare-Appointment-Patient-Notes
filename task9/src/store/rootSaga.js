import { all } from "redux-saga/effects";
import doctorsSaga from "../sagas/doctorsSaga";
import appointmentsSaga from "../sagas/appointmentsSaga";

export default function* rootSaga() {
  yield all([doctorsSaga(), appointmentsSaga()]);
}
