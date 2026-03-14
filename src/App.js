import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@mui/material";

import { ColorModeContext, useMode } from "./theme";

import Topbar from "./scenes/global/Topbar";
import Sidebar from "./scenes/global/Sidebar";

import Dashboard from "./scenes/dashboard";
import Team from "./scenes/team";
import Form from "./scenes/form";
import Calendar from "./scenes/calender";

import Login from "./pages/login";
import Signup from "./pages/signup";
import RoleRoute from "./Routes/RoleRoute";
// import ProtectedRoute from "./Routes/ProtectedRoute";
import Attendance from "./pages/Attendance";
import AttendanceCalendar from "./scenes/attendance";


function Layout({ isSidebar, setIsSidebar }) {
  return (
    <div className="app">
      <Sidebar isSidebar={isSidebar} />

      <main className="content">
        <Topbar setIsSidebar={setIsSidebar} />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/team" element={<Team />} />
          <Route path="/form" element={<Form />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/calendar/:userId" element={<AttendanceCalendar />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  const [theme, colorMode] = useMode();
  const [isSidebar, setIsSidebar] = useState(true);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <Routes>

          {/* PUBLIC ROUTES */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
          path="/attendance"
          element={
            <RoleRoute role={"employee"}>
              <Attendance userId={localStorage.getItem("user_id")} />
            </RoleRoute >
          }
          />
          {/* PROTECTED ROUTES */}
          <Route
            path="/*"
            element={
              <RoleRoute role={"admin"}>
               
                <Layout
                  isSidebar={isSidebar}
                  setIsSidebar={setIsSidebar}
                />
              </RoleRoute>
            }
          />

        </Routes>

      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;