import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Stack,
  MenuItem,
  Typography,
  CircularProgress,
} from "@mui/material";
import { saveDraft, publishAppointment } from "../actions/appointmentsActions";

export default function BookAppointment() {
  const dispatch = useDispatch();
  const doctors = useSelector((s) => s.doctors.list);
  const { loading, success, error } = useSelector((s) => s.appointments);
  const [form, setForm] = useState({ name: "", doctorId: "", notes: "" });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleDraft = () => {
    if (form.name && form.doctorId) dispatch(saveDraft({ ...form, status: "draft" }));
  };

  const handlePublish = () => {
    if (form.name && form.doctorId) dispatch(publishAppointment({ ...form, status: "pending" }));
  };

  return (
    <Card sx={{ p: 2, background: "rgba(255,255,255,0.9)", borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, color: "primary.dark" }}>
          Book New Appointment
        </Typography>
        <Stack spacing={2}>
          <TextField label="Patient Name" name="name" fullWidth onChange={change} />
          <TextField select label="Select Doctor" name="doctorId" fullWidth onChange={change}>
            {doctors.map((d) => (
              <MenuItem key={d.id} value={d.id}>
                {d.name} — {d.specialty}
              </MenuItem>
            ))}
          </TextField>
          <TextField label="Notes" name="notes" multiline rows={3} fullWidth onChange={change} />

          {loading && <CircularProgress size={28} sx={{ alignSelf: "center" }} />}
          {success && <Typography color="success.main">{success}</Typography>}
          {error && <Typography color="error.main">{error}</Typography>}

          <Stack direction="row" spacing={2}>
            <Button variant="contained" color="secondary" onClick={handleDraft}>
              Save as Draft
            </Button>
            <Button variant="contained" color="primary" onClick={handlePublish}>
              Publish Appointment
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
