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

const initialState = {
  drafts: [],
  appointments: [],
  loading: false,
  success: "",
  error: "",
};

export default function appointmentsReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_APPOINTMENTS_REQUEST:
    case SAVE_DRAFT:
    case PUBLISH_APPOINTMENT:
      return { ...state, loading: true, success: "", error: "" };

    case SAVE_DRAFT_SUCCESS:
      return {
        ...state,
        loading: false,
        success: "Draft saved successfully!",
        drafts: [...state.drafts, action.payload],
      };

    case SAVE_DRAFT_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case PUBLISH_APPOINTMENT_SUCCESS:
      return {
        ...state,
        loading: false,
        success: "Appointment published!",
        appointments: state.appointments.some(
          (a) => a.id === action.payload.id
        )
          ? state.appointments
          : [...state.appointments, action.payload],
      };

    case PUBLISH_APPOINTMENT_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case UPDATE_NOTES_SUCCESS:
      return {
        ...state,
        appointments: state.appointments.map((a) =>
          a.id === action.payload.id
            ? { ...a, notes: action.payload.notes }
            : a
        ),
        success: "Notes updated!",
      };

    case UPDATE_NOTES_FAILURE:
      return { ...state, error: action.payload };

    case UPDATE_DRAFT_NOTES_SUCCESS:
      return {
        ...state,
        drafts: state.drafts.map((d) =>
          d.id === action.payload.id
            ? { ...d, notes: action.payload.notes }
            : d
        ),
      };

    case UPDATE_APPOINTMENT_STATUS_SUCCESS:
      return {
        ...state,
        appointments: state.appointments.map((a) =>
          a.id === action.payload.id
            ? { ...a, status: action.payload.status }
            : a
        ),
        success: `Appointment ${action.payload.status}!`,
      };

    case UPDATE_APPOINTMENT_STATUS_FAILURE:
      return { ...state, error: action.payload };

    case FETCH_APPOINTMENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        appointments: action.payload,
      };

    case FETCH_APPOINTMENTS_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case "DELETE_APPOINTMENT_SUCCESS":
      return {
        ...state,
        appointments: state.appointments.filter(
          (a) => a.id !== action.payload
        ),
        success: "Appointment deleted successfully!",
      };

    case "DELETE_DRAFT_SUCCESS":
      return {
        ...state,
        drafts: state.drafts.filter((d) => d.id !== action.payload),
        success: "Draft deleted successfully!",
      };

    case "DELETE_APPOINTMENT_FAILURE":
    case "DELETE_DRAFT_FAILURE":
      return { ...state, error: action.payload };

    default:
      return state;
  }
}
