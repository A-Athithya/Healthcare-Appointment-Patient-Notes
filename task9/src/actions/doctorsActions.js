export const FETCH_DOCTORS_REQUEST = "FETCH_DOCTORS_REQUEST";
export const FETCH_DOCTORS_SUCCESS = "FETCH_DOCTORS_SUCCESS";
export const FETCH_DOCTORS_FAILURE = "FETCH_DOCTORS_FAILURE";

export const fetchDoctorsRequest = () => ({ type: FETCH_DOCTORS_REQUEST });
export const fetchDoctorsSuccess = (data) => ({ type: FETCH_DOCTORS_SUCCESS, payload: data });
export const fetchDoctorsFailure = (error) => ({ type: FETCH_DOCTORS_FAILURE, payload: error });
