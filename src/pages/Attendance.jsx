import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import Topbar from "../scenes/global/Topbar";

import { checkIn, checkOut } from "../api/attendance";

export default function Attendance({ userId }) {

  const [checkedIn, setCheckedIn] = useState(false);
  const [attendanceId, setAttendanceId] = useState(null);
  const [message, setMessage] = useState("");

  const handleAttendance = async () => {
    try {

      if (!checkedIn) {

        const data = await checkIn(userId);

        setCheckedIn(true);
        setAttendanceId(data.id);
        setMessage("Checked In Successfully ✅");

      } else {

        await checkOut(attendanceId);

        setCheckedIn(false);
        setMessage("Checked Out Successfully ✅");
      }

    } catch (err) {
      console.log(err);
      setMessage(err.response?.data?.detail || "Error occurred");
    }
  };

  return (
    <>
      <Topbar />

      <Box
        display="flex"
        height="100vh"
        justifyContent="center"
        alignItems="center"
      >
        <Box
          width="400px"
          p="30px"
          borderRadius="8px"
          boxShadow="0 0 10px rgba(0,0,0,0.1)"
          backgroundColor="#32587d"
          textAlign="center"
        >

          <Typography variant="h4" mb={3} color="white">
            Attendance
          </Typography>

          <Button
            variant="contained"
            color={checkedIn ? "error" : "success"}
            onClick={handleAttendance}
          >
            {checkedIn ? "Check Out" : "Check In"}
          </Button>

          {message && (
            <Typography mt={3} color="white">
              {message}
            </Typography>
          )}

        </Box>
      </Box>
    </>
  );
}