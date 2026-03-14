import React, { useEffect, useState } from "react";
import { Box, useTheme } from "@mui/material";
import { DataGrid, GridActionsCellItem } from "@mui/x-data-grid";
import { tokens } from "../../theme";

import DeleteIcon from "@mui/icons-material/Delete";
import SecurityIcon from "@mui/icons-material/Security";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

import { useNavigate } from "react-router-dom";

import Header from "../../components/Header";
import { getUsers, deleteUserApi, updateUserApi } from "../../api/user";

const Team = () => {

  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  // Delete user
  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await deleteUserApi(id);

      setUsers((prev) => prev.filter((user) => user.id !== id));

    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  // Toggle admin role
  const EditAdmin = async (id) => {
    try {

      const user = users.find((u) => u.id === id);
      if (!user) return;

      const newRole = user.role === "admin" ? "employee" : "admin";

      const updatedUser = await updateUserApi(id, {
        name: user.name,
        role: newRole,
      });

      setUsers((prev) =>
        prev.map((u) => (u.id === id ? updatedUser : u))
      );
      navigate("/team");
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  // Edit name
  const Editdata = async (id) => {
    try {

      const user = users.find((u) => u.id === id);
      if (!user) return;

      const newName = prompt("Enter new name", user.name);
      if (!newName) return;

      const updatedUser = await updateUserApi(id, {
        name: newName,
      });

      setUsers((prev) =>
        prev.map((u) => (u.id === id ? updatedUser : u))
      );
      navigate("/team");
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  // Open Calendar
  const openCalendar = (id) => {
    navigate(`/calendar/${id}`);
  };

  const columns = [
    { field: "id", headerName: "ID", flex: 0.5 },

    {
      field: "name",
      headerName: "Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },

    {
      field: "email",
      headerName: "Email",
      flex: 1,
    },

    {
      field: "role",
      headerName: "Role",
      flex: 1,
    },

    // NEW CALENDAR COLUMN
    {
      field: "calendar",
      headerName: "Attendance",
      flex: 1,
      renderCell: (params) => (
        <GridActionsCellItem
          icon={<CalendarMonthIcon />}
          label="Calendar"
          onClick={() => openCalendar(params.id)}
        />
      ),
    },

    {
      field: "actions",
      type: "actions",
      headerName: "Actions",
      flex: 1,
      getActions: (params) => [
        <GridActionsCellItem
          icon={<DeleteIcon />}
          label="Delete"
          onClick={() => deleteUser(params.id)}
        />,
        <GridActionsCellItem
          icon={<SecurityIcon />}
          label="Toggle Role"
          onClick={() => EditAdmin(params.id)}
          showInMenu
        />,
        <GridActionsCellItem
          icon={<SecurityIcon />}
          label="Edit"
          onClick={() => Editdata(params.id)}
          showInMenu
        />,
      ],
    },
  ];

  return (
    <Box m="20px" display="flex" flexDirection="column">

      <Header title="TEAM" subtitle="Managing the Team Members" />

      <Box
        m="20px 0 0 0"
        height="60vh"
        width="100%"
        sx={{
          "& .MuiDataGrid-root": { border: "none" },
          "& .MuiDataGrid-cell": { borderBottom: "none" },
          "& .name-column--cell": { color: colors.greenAccent[300] },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: colors.blueAccent[700],
          },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: colors.primary[400],
          },
          "& .MuiDataGrid-footerContainer": {
            backgroundColor: colors.blueAccent[700],
          },
        }}
      >

        <DataGrid
          checkboxSelection
          rows={users}
          columns={columns}
          getRowId={(row) => row.id}
        />

      </Box>

    </Box>
  );
};

export default Team;