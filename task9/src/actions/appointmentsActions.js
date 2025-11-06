export const SAVE_DRAFT = "SAVE_DRAFT";
export const SAVE_DRAFT_SUCCESS = "SAVE_DRAFT_SUCCESS";
export const SAVE_DRAFT_FAILURE = "SAVE_DRAFT_FAILURE";

export const PUBLISH_APPOINTMENT = "PUBLISH_APPOINTMENT";
export const PUBLISH_APPOINTMENT_SUCCESS = "PUBLISH_APPOINTMENT_SUCCESS";
export const PUBLISH_APPOINTMENT_FAILURE = "PUBLISH_APPOINTMENT_FAILURE";

export const UPDATE_NOTES = "UPDATE_NOTES";
export const UPDATE_NOTES_SUCCESS = "UPDATE_NOTES_SUCCESS";
export const UPDATE_NOTES_FAILURE = "UPDATE_NOTES_FAILURE";

export const UPDATE_DRAFT_NOTES = "UPDATE_DRAFT_NOTES";
export const UPDATE_DRAFT_NOTES_SUCCESS = "UPDATE_DRAFT_NOTES_SUCCESS";
export const UPDATE_DRAFT_NOTES_FAILURE = "UPDATE_DRAFT_NOTES_FAILURE";

export const UPDATE_APPOINTMENT_STATUS = "UPDATE_APPOINTMENT_STATUS";
export const UPDATE_APPOINTMENT_STATUS_SUCCESS = "UPDATE_APPOINTMENT_STATUS_SUCCESS";
export const UPDATE_APPOINTMENT_STATUS_FAILURE = "UPDATE_APPOINTMENT_STATUS_FAILURE";

export const FETCH_APPOINTMENTS_REQUEST = "FETCH_APPOINTMENTS_REQUEST";
export const FETCH_APPOINTMENTS_SUCCESS = "FETCH_APPOINTMENTS_SUCCESS";
export const FETCH_APPOINTMENTS_FAILURE = "FETCH_APPOINTMENTS_FAILURE";

export const saveDraft = (data) => ({ type: SAVE_DRAFT, payload: data });
export const publishAppointment = (data) => ({ type: PUBLISH_APPOINTMENT, payload: data });
export const updateNotesAction = (id, notes) => ({ type: UPDATE_NOTES, payload: { id, notes } });
export const updateDraftNotesAction = (id, notes) => ({ type: UPDATE_DRAFT_NOTES, payload: { id, notes } });
export const updateAppointmentStatus = (id, status) => ({ type: UPDATE_APPOINTMENT_STATUS, payload: { id, status } });
export const fetchAppointmentsRequest = () => ({ type: FETCH_APPOINTMENTS_REQUEST });
