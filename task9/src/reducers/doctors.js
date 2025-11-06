import {
  FETCH_DOCTORS_REQUEST,
  FETCH_DOCTORS_SUCCESS,
  FETCH_DOCTORS_FAILURE,
} from "../actions/doctorsActions";

const initialState = { list: [], loading: false, error: "" };

export default function doctorsReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_DOCTORS_REQUEST:
      return { ...state, loading: true, error: "" };
    case FETCH_DOCTORS_SUCCESS:
      return { ...state, loading: false, list: action.payload };
    case FETCH_DOCTORS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
