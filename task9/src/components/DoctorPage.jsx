import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateAppointmentStatus } from "../actions/appointmentsActions";
import { Card, CardContent, Typography, Stack, Button } from "@mui/material";

export default function DoctorPage() {
  const doctors = useSelector((s) => s.doctors.list);
  const appointments = useSelector((s) => s.appointments.appointments);
  const dispatch = useDispatch();

  return (
    <div>
    <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
        Available Doctors
      </Typography>
    <Stack spacing={3}>
      {doctors.map((d) => (
        <Card key={d.id} sx={{ p: 1 }}>
          <CardContent>
            <Typography variant="h6" color="primary.main">
              {d.name} — {d.specialty}
            </Typography>
            <Typography variant="subtitle2" sx={{ mt: 1 }}>
              Pending Requests:
            </Typography>

            {appointments.filter((a) => a.doctorId === d.id && a.status === "pending").length === 0 && (
              <Typography color="text.secondary">No requests</Typography>
            )}

            {appointments
              .filter((a, index, self) => a.doctorId === d.id && a.status === "pending" &&
                    index === self.findIndex((b) => b.name.toLowerCase() === a.name.toLowerCase() &&
                    b.doctorId === a.doctorId
                    )
                )
              .map((a) => (
                <Stack
                  key={a.id}
                  direction="row"
                  justifyContent="space-between"
                  sx={{
                    mt: 1,
                    backgroundColor: "#f1f8ff",
                    borderRadius: 2,
                    p: 1,
                    "&:hover": {
                      backgroundColor: "#e3f2fd",
                    },
                  }}
                >
                  <Typography>{a.name}</Typography>
                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      onClick={() => dispatch(updateAppointmentStatus(a.id, "confirmed"))}
                    >
                      Accept
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      onClick={() => dispatch(updateAppointmentStatus(a.id, "cancelled"))}
                    >
                      Reject
                    </Button>
                  </Stack>
                </Stack>
              ))}
          </CardContent>
        </Card>
      ))}
    </Stack>
    </div>
  );
}
