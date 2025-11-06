import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_DOCTORS_REQUEST,
  fetchDoctorsSuccess,
  fetchDoctorsFailure,
} from "../actions/doctorsActions";
import { fetchDoctors } from "../api";

function* handleFetchDoctors() {
  try {
    const res = yield call(fetchDoctors);
    yield put(fetchDoctorsSuccess(res.data));
  } catch (e) {
    yield put(fetchDoctorsFailure(e.message));
  }
}

export default function* doctorsSaga() {
  yield takeLatest(FETCH_DOCTORS_REQUEST, handleFetchDoctors);
}
