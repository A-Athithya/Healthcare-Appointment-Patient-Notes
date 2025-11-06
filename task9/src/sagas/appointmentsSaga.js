import { call, put, takeLatest, delay } from "redux-saga/effects";
import {
  saveDraft,
  publishAppointment,
  getAppointmentStatus,
  updateNotes,
  deleteAppointment,
  deleteDraft,
} from "../api";
import {
  SAVE_DRAFT,
  SAVE_DRAFT_SUCCESS,
  SAVE_DRAFT_FAILURE,
  PUBLISH_APPOINTMENT,
  PUBLISH_APPOINTMENT_SUCCESS,
  PUBLISH_APPOINTMENT_FAILURE,
  UPDATE_NOTES_SUCCESS,
  UPDATE_NOTES_FAILURE,
  UPDATE_DRAFT_NOTES_SUCCESS,
  UPDATE_APPOINTMENT_STATUS_SUCCESS,
  UPDATE_APPOINTMENT_STATUS_FAILURE,
  FETCH_APPOINTMENTS_REQUEST,
  FETCH_APPOINTMENTS_SUCCESS,
  FETCH_APPOINTMENTS_FAILURE,
} from "../actions/appointmentsActions";

function* retryWithBackoff(fn, args, retries = 3, delayMs = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      return yield call(fn, ...args);
    } catch (e) {
      if (i < retries - 1) yield delay(delayMs * Math.pow(2, i));
      else throw e;
    }
  }
}

function* handleSaveDraft(action) {
  try {
    const res = yield call(saveDraft, action.payload);
    yield put({ type: SAVE_DRAFT_SUCCESS, payload: res.data });
  } catch (e) {
    yield put({ type: SAVE_DRAFT_FAILURE, payload: e.message });
  }
}

function* handlePublishAppointment(action) {
  try {
    const res = yield retryWithBackoff(publishAppointment, [action.payload]);
    const data = res.data;
    yield put({ type: PUBLISH_APPOINTMENT_SUCCESS, payload: data });
    let isDone = false;
    while (!isDone) {
      yield delay(5000);
      try {
        const poll = yield call(getAppointmentStatus, data.id);
        const status = poll.data.status;
        if (status !== "pending") {
          yield put({
            type: UPDATE_APPOINTMENT_STATUS_SUCCESS,
            payload: { ...data, status },
          });
          isDone = true; 
        }
      } catch (err) {
        console.log("Polling error:", err.message);
      }
    }
  } catch (e) {
    yield put({ type: PUBLISH_APPOINTMENT_FAILURE, payload: e.message });
  }
}

function* handleUpdateNotes(action) {
  try {
    const res = yield call(updateNotes, action.payload.id, action.payload.notes);
    yield put({ type: UPDATE_NOTES_SUCCESS, payload: res.data });
  } catch (e) {
    yield put({ type: UPDATE_NOTES_FAILURE, payload: e.message });
  }
}

function* handleUpdateDraftNotes(action) {
  try {
    yield put({
      type: UPDATE_DRAFT_NOTES_SUCCESS,
      payload: { id: action.payload.id, notes: action.payload.notes },
    });
  } catch (e) {
    console.log("Draft note update failed:", e.message);
  }
}

function* handleFetchAppointments() {
  try {
    const res = yield call(fetch, "http://localhost:5000/appointments");
    const data = yield res.json();
    yield put({ type: FETCH_APPOINTMENTS_SUCCESS, payload: data });
  } catch (e) {
    yield put({ type: FETCH_APPOINTMENTS_FAILURE, payload: e.message });
  }
}

function* handleDeleteAppointment(action) {
  try {
    yield call(deleteAppointment, action.payload);
    yield put({ type: "DELETE_APPOINTMENT_SUCCESS", payload: action.payload });
  } catch (e) {
    yield put({ type: "DELETE_APPOINTMENT_FAILURE", payload: e.message });
  }
}

function* handleDeleteDraft(action) {
  try {
    yield call(deleteDraft, action.payload);
    yield put({ type: "DELETE_DRAFT_SUCCESS", payload: action.payload });
  } catch (e) {
    yield put({ type: "DELETE_DRAFT_FAILURE", payload: e.message });
  }
}

function* handleUpdateAppointmentStatus(action) {
  try {
    const { id, status } = action.payload;
    yield put({
      type: UPDATE_APPOINTMENT_STATUS_SUCCESS,
      payload: { id, status },
    });
  } catch (e) {
    yield put({
      type: UPDATE_APPOINTMENT_STATUS_FAILURE,
      payload: e.message,
    });
  }
}

export default function* appointmentsSaga() {
  yield takeLatest(SAVE_DRAFT, handleSaveDraft);
  yield takeLatest(PUBLISH_APPOINTMENT, handlePublishAppointment);
  yield takeLatest("UPDATE_NOTES", handleUpdateNotes);
  yield takeLatest("UPDATE_DRAFT_NOTES", handleUpdateDraftNotes);
  yield takeLatest("UPDATE_APPOINTMENT_STATUS", handleUpdateAppointmentStatus);
  yield takeLatest(FETCH_APPOINTMENTS_REQUEST, handleFetchAppointments);
  yield takeLatest("DELETE_APPOINTMENT_REQUEST", handleDeleteAppointment);
  yield takeLatest("DELETE_DRAFT_REQUEST", handleDeleteDraft);
}
