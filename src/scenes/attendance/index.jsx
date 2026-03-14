import React, { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import { formatDate } from "@fullcalendar/core";

import { Box, List, ListItem, ListItemText, Typography, useTheme } from "@mui/material";
import { useParams } from "react-router-dom";

import Header from "../../components/Header";
import { tokens } from "../../theme";

import { getUserAttendance } from "../../api/attendance";

const AttendanceCalendar = () => {

  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const { userId } = useParams();

  const [events, setEvents] = useState([]);
  const [currentEvents, setCurrentEvents] = useState([]);

  // Load attendance
  useEffect(() => {

    const loadAttendance = async () => {
      try {
        console.log(userId,"userId")
        const data = await getUserAttendance(userId);

        const formattedEvents = data.map((item) => {
          console.log(item,"item")
          const present = item.check_in !== null;

          return {
            id: item.id,
            title: present ? "🟢 Present" : "🔴 Absent",
            start: item.check_in,
            end: item.check_out,
            backgroundColor: present ? "#4CAF50" : "#f44336",
            borderColor: present ? "#4CAF50" : "#f44336",
          };

        });

        setEvents(formattedEvents);

      } catch (error) {
        console.log("Attendance load error:", error);
      }
    };

    loadAttendance();

  }, [userId]);

  return (
    <Box m="20px">

      <Header
        title="Attendance Calendar"
        subtitle={`User ID: ${userId}`}
      />

      <Box display="flex" justifyContent="space-between">

       {/* SIDEBAR */}
<Box
  flex="1 1 20%"
  backgroundColor={colors.primary[400]}
  p="15px"
  borderRadius="4px"
  height="65vh"
>

  <Typography variant="h5">Attendance</Typography>

  <List
    sx={{
      maxHeight: "55vh",
      overflowY: "auto"
    }}
  >

    {currentEvents.map((event) => (

      <ListItem
        key={event.id}
        sx={{
          backgroundColor: event.backgroundColor,
          margin: "10px 0",
          borderRadius: "4px",
        }}
      >

        <ListItemText
          primary={event.title}
          secondary={
            <Typography>
              {formatDate(event.start, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </Typography>
          }
        />

      </ListItem>

    ))}

  </List>

</Box>

        {/* CALENDAR */}
        <Box flex="1 1 100%" ml="15px">

          <FullCalendar
            height="65vh"
            plugins={[
              dayGridPlugin,
              interactionPlugin,
              listPlugin
            ]}

            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,listMonth"
            }}

            initialView="dayGridMonth"
            editable={false}
            selectable={false}
            events={events}
            eventsSet={(events) => setCurrentEvents(events)}
          />

        </Box>

      </Box>

    </Box>
  );
};

export default AttendanceCalendar;