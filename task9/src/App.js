import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme";
import DoctorPage from "./components/DoctorPage";
import BookAppointment from "./components/BookAppointment";
import MyAppointments from "./components/MyAppointments";
import { fetchDoctorsRequest } from "./actions/doctorsActions";
import { fetchAppointmentsRequest } from "./actions/appointmentsActions";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

export default function App() {
  const [page, setPage] = useState("book");
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchDoctorsRequest());
    dispatch(fetchAppointmentsRequest());
  }, [dispatch]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar
        position="sticky"
        sx={{
          background: "linear-gradient(90deg, #1976d2, #004ba0)",
          boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
        }}
      >
        <Toolbar>
          <LocalHospitalIcon sx={{ mr: 1, fontSize: 28 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Healthcare Appointment & Patient Notes
          </Typography>
          <Button color="inherit" onClick={() => setPage("doctors")}>
            Doctors
          </Button>
          <Button color="inherit" onClick={() => setPage("book")}>
            Book
          </Button>
          <Button color="inherit" onClick={() => setPage("appointments")}>
            My Appointments
          </Button>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)",
          py: 4,
        }}
      >
        <Container maxWidth="md">
          {page === "doctors" && <DoctorPage />}
          {page === "book" && <BookAppointment />}
          {page === "appointments" && <MyAppointments />}
        </Container>
      </Box>
    </ThemeProvider>
  );
}
