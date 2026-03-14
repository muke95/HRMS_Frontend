import { Box, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import { useEffect, useState } from "react";

// Proper HRMS Icons
import GroupIcon from "@mui/icons-material/Group";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";

import Header from "../../components/Header";
import StatBox from "../../components/StarBox";
import AttendanceChart from "../../components/AttendanceChart";

import {
  getDashboardStats,
  getAttendanceGraph,
} from "../../api/dashboard";

const Dashboard = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const [stats, setStats] = useState({
    total_users: 0,
    total_attendance_today: 0,
    total_checkin_today: 0,
    total_checkout_today: 0,
  });

  const [graph, setGraph] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const statsData = await getDashboardStats();
      const graphData = await getAttendanceGraph();

      setStats(statsData);
      setGraph(graphData);
    } catch (err) {
      console.error("Dashboard API Error:", err);
    }
  };

  return (
    <Box m="20px">
      {/* HEADER */}
      <Header title="DASHBOARD" subtitle="Welcome to HRMS Dashboard" />

      {/* GRID */}
      <Box
        display="grid"
        gridTemplateColumns="repeat(12, 1fr)"
        gridAutoRows="120px"
        gap="20px"
      >
        {/* TOTAL USERS */}
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={stats.total_users}
            subtitle="Total Employees"
            progress="0.75"
            icon={
              <GroupIcon
                sx={{ color: colors.greenAccent[500], fontSize: 28 }}
              />
            }
          />
        </Box>

        {/* TODAY ATTENDANCE */}
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={stats.total_attendance_today}
            subtitle="Today Attendance"
            progress="0.50"
            icon={
              <EventAvailableIcon
                sx={{ color: colors.greenAccent[500], fontSize: 28 }}
              />
            }
          />
        </Box>

        {/* CHECK-IN */}
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={stats.total_checkin_today}
            subtitle="Check-In Today"
            progress="0.30"
            icon={
              <LoginIcon
                sx={{ color: colors.greenAccent[500], fontSize: 28 }}
              />
            }
          />
        </Box>

        {/* CHECK-OUT */}
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={stats.total_checkout_today}
            subtitle="Check-Out Today"
            progress="0.80"
            icon={
              <LogoutIcon
                sx={{ color: colors.greenAccent[500], fontSize: 28 }}
              />
            }
          />
        </Box>

        {/* GRAPH */}
        <Box
          gridColumn="span 8"
          gridRow="span 2"
          backgroundColor={colors.blueAccent[500]}
          p="20px"
        >
          <Typography
            variant="h5"
            fontWeight="600"
            color={colors.grey[100]}
            mb="10px"
          >
            Attendance Last 7 Days
          </Typography>

          <Box height="200px">
            <AttendanceChart data={graph} />
          </Box>
        </Box>

        {/* RIGHT SIDE PANEL */}
        <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          p="20px"
        >
          <Typography variant="h5" fontWeight="600">
            HRMS Overview
          </Typography>

          <Typography mt="15px">
            • Total Employees: {stats.total_users}
          </Typography>

          <Typography mt="10px">
            • Present Today: {stats.total_attendance_today}
          </Typography>

          <Typography mt="10px">
            • Check-In: {stats.total_checkin_today}
          </Typography>

          <Typography mt="10px">
            • Check-Out: {stats.total_checkout_today}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;