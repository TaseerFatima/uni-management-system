import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  Tabs,
  Tab,
  List,
  ListItem,
  Button,
} from "@mui/material";
import API from "../api";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "student" | "teacher" | "admin";
  age: number;
  courses?: Course[];
}

interface Course {
  _id: string;
  title: string;
  description: string;
}

function StudentDashboard() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [profile, setProfile] = useState<User | null>(null);
  const [allCourses, setAllCourses] = useState<Course[]>([]);

  const user: User | null = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user") as string)
    : null;

  const fetchProfile = async () => {
    try {
      if (!user?._id) return;
      const res = await API.get<User>(`/users/${user._id}`);
      setProfile(res.data);
    } catch (err) {
      alert("Failed to fetch profile!");
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await API.get<Course[]>("/courses");
      setAllCourses(res.data);
    } catch (err) {
      alert("Failed to fetch courses!");
    }
  };

  const handleRegister = async (id: string) => {
    try {
      if (!user?._id) return;
      await API.post(`/courses/${id}/register`, { studentId: user._id });
      alert("Registered successfully!");
      fetchProfile();
    } catch (err) {
      alert("Failed to register!");
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchCourses();
  }, []);

  return (
    <Container>
      <Box
        sx={{
          borderRadius: 2,
          bgcolor: "#bdbdbd",
          mt: 5,
          mx: "auto",
          color: "white",
          p: 3,
          mb: 4,
        }}
      >
        <Typography
          variant="h4"
          sx={{ textAlign: "center", fontWeight: "bold" }}
        >
          Student Portal
        </Typography>

        <Tabs
          value={activeTab}
          onChange={(_, val: number) => setActiveTab(val)}
          textColor="inherit"
          TabIndicatorProps={{ style: { backgroundColor: "#BF5700" } }}
          variant="scrollable"
          scrollButtons
          allowScrollButtonsMobile
          sx={{
            "& .MuiTab-root": {
              color: "#fff",
              "&:hover": { color: "#BF5700" },
            },
            "& .Mui-selected": {
              color: "#BF5700",
              fontWeight: "bold",
            },
          }}
        >
          <Tab label="Profile" />
          <Tab label="All Courses" />
        </Tabs>
      </Box>

      {activeTab === 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6">My Profile</Typography>
          {profile ? (
            <>
              <p>
                <b>Name:</b> {profile.name}
              </p>
              <p>
                <b>Email:</b> {profile.email}
              </p>
              <p>
                <b>Age:</b> {profile.age}
              </p>
              <p>
                <b>Role:</b> {profile.role}
              </p>
            </>
          ) : (
            <p>Loading...</p>
          )}
        </Box>
      )}

      {activeTab === 1 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6">All Courses</Typography>
          {allCourses.length > 0 ? (
            <List>
              {allCourses.map((c) => (
                <ListItem
                  key={c._id}
                  sx={{ display: "flex", justifyContent: "space-between" }}
                >
                  {c.title}
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => handleRegister(c._id)}
                  >
                    Register
                  </Button>
                </ListItem>
              ))}
            </List>
          ) : (
            <p>No courses available.</p>
          )}
        </Box>
      )}
    </Container>
  );
}
export default StudentDashboard;
