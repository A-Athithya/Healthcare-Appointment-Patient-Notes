import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  updateNotesAction,
  updateDraftNotesAction,
} from "../actions/appointmentsActions";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  Divider,
} from "@mui/material";

export default function MyAppointments() {
  const { appointments, drafts } = useSelector((state) => state.appointments);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [editType, setEditType] = useState(""); 
  const [tempNote, setTempNote] = useState("");

  const handleEdit = (item, type) => {
    setEditId(item.id);
    setEditType(type);
    setTempNote(item.notes || "");
  };

  const handleSave = (id) => {
    if (editType === "draft") {
      dispatch(updateDraftNotesAction(id, tempNote));
    } else {
      dispatch(updateNotesAction(id, tempNote));
    }
    setEditId(null);
    setEditType("");
  };

const handleDelete = (id, type) => {
  if (type === "draft") {
    dispatch({ type: "DELETE_DRAFT_REQUEST", payload: id });
  } else {
    dispatch({ type: "DELETE_APPOINTMENT_REQUEST", payload: id });
  }
};


  return (
    <Stack spacing={3}>
      <Typography variant="h5" sx={{ fontWeight: "bold", color: "#1976d2" }}>
        My Appointments
      </Typography>
      <Divider />

      {appointments.length === 0 ? (
        <Typography sx={{ color: "gray" }}>No appointments yet.</Typography>
      ) : (
        appointments.map((a) => (
          <Card
            key={a.id}
            sx={{
              p: 2,
              borderRadius: 2,
              boxShadow: 3,
              transition: "0.3s",
              "&:hover": { boxShadow: 6, background: "#f8fbff" },
            }}
          >
            <CardContent>
              <Typography variant="h6">Doctor ID: {a.doctorId}</Typography>
              <Typography>Patient: {a.name}</Typography>
              <Typography>Status: {a.status}</Typography>

              <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                  Notes:
                </Typography>

                {editId === a.id && editType === "appointment" ? (
                  <>
                    <TextField
                      value={tempNote}
                      onChange={(e) => setTempNote(e.target.value)}
                      size="small"
                      variant="outlined"
                      sx={{ flexGrow: 1 }}
                    />
                    <Button
                      variant="contained"
                      color="success"
                      onClick={() => handleSave(a.id)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => {
                        setEditId(null);
                        setEditType("");
                      }}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Typography sx={{ flexGrow: 1 }}>
                      {a.notes && a.notes.trim() !== ""
                        ? a.notes
                        : "No notes added yet."}
                    </Typography>
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() => handleEdit(a, "appointment")}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => handleDelete(a.id, "appointment")}
                    >
                      Delete
                    </Button>
                  </>
                )}
              </Stack>
            </CardContent>
          </Card>
        ))
      )}

      <Typography
        variant="h5"
        sx={{ fontWeight: "bold", mt: 4, color: "#ff9800" }}
      >
        Saved Drafts
      </Typography>
      <Divider />

      {drafts.length === 0 ? (
        <Typography sx={{ color: "gray" }}>No drafts saved yet.</Typography>
      ) : (
        drafts.map((d) => (
          <Card
            key={d.id}
            sx={{
              p: 2,
              borderRadius: 2,
              boxShadow: 3,
              transition: "0.3s",
              "&:hover": { boxShadow: 6, background: "#fff8f1" },
            }}
          >
            <CardContent>
              <Typography variant="h6">Doctor ID: {d.doctorId}</Typography>
              <Typography>Patient: {d.name}</Typography>
              <Typography>Status: {d.status}</Typography>

              <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                  Notes:
                </Typography>

                {editId === d.id && editType === "draft" ? (
                  <>
                    <TextField
                      value={tempNote}
                      onChange={(e) => setTempNote(e.target.value)}
                      size="small"
                      variant="outlined"
                      sx={{ flexGrow: 1 }}
                    />
                    <Button
                      variant="contained"
                      color="success"
                      onClick={() => handleSave(d.id)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => {
                        setEditId(null);
                        setEditType("");
                      }}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Typography sx={{ flexGrow: 1 }}>
                      {d.notes && d.notes.trim() !== ""
                        ? d.notes
                        : "No notes added yet."}
                    </Typography>
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() => handleEdit(d, "draft")}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => handleDelete(d.id, "draft")}
                    >
                      Delete
                    </Button>
                  </>
                )}
              </Stack>
            </CardContent>
          </Card>
        ))
      )}
    </Stack>
  );
}
