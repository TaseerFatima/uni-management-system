import { useEffect, useState, ChangeEvent } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  List,
  ListItem,
  MenuItem,
  Tabs,
  Tab,
} from "@mui/material";
import API from "../api";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "student" | "teacher" | "admin";
  age: number;
}

interface Course {
  _id: string;
  title: string;
  description: string;
}

interface NewUser {
  name: string;
  email: string;
  password: string;
  role: "student" | "teacher";
  age: string; 
}

interface NewCourse {
  title: string;
  description: string;
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [newUser, setNewUser] = useState<NewUser>({
    name: "",
    email: "",
    password: "",
    role: "student",
    age: "",
  });
  const [newCourse, setNewCourse] = useState<NewCourse>({
    title: "",
    description: "",
  });
  const [searchName, setSearchName] = useState<string>("");
  const [minAge, setMinAge] = useState<string>("");

  const fetchUsers = async () => {
    const res = await API.get<User[]>("/users");
    setUsers(res.data);
  };

  const fetchCourses = async () => {
    const res = await API.get<Course[]>("/courses");
    setCourses(res.data);
  };

  useEffect(() => {
    fetchUsers();
    fetchCourses();
  }, []);

  const handleAddUser = async () => {
    await API.post("/auth/signup", {
      ...newUser,
      age: Number(newUser.age),
    });
    alert("New User added successfully!");
    fetchUsers();
  };

  const handleAddCourse = async () => {
    await API.post("/courses/add", newCourse);
    alert("New course enrolled Successfully!");
    fetchCourses();
  };

  const handleSearch = async () => {
    const res = await API.get<User[]>(
      `/users?name=${searchName}&minAge=${minAge}`
    );
    setSearchResults(res.data);
  };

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
          Admin Portal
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
              "&:hover": {
                color: "#BF5700",
              },
            },
            "& .Mui-selected": {
              color: "#BF5700",
              fontWeight: "bold",
            },
          }}
        >
          <Tab label="Register Student/Teacher" />
          <Tab label="Add Course" />
          <Tab label="Search User" />
          <Tab label="All Users" />
          <Tab label="All Courses" />
        </Tabs>
      </Box>

      <Box>
        {activeTab === 0 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">Register Student / Teacher</Typography>
            <TextField
              label="Name"
              value={newUser.name}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setNewUser({ ...newUser, name: e.target.value })
              }
              fullWidth
              margin="normal"
            />
            <TextField
              label="Email"
              value={newUser.email}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
              fullWidth
              margin="normal"
            />
            <TextField
              label="Password"
              type="password"
              value={newUser.password}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setNewUser({ ...newUser, password: e.target.value })
              }
              fullWidth
              margin="normal"
            />
            <TextField
              label="Age"
              value={newUser.age}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setNewUser({ ...newUser, age: e.target.value })
              }
              fullWidth
              margin="normal"
            />
            <TextField
              select
              label="Role"
              value={newUser.role}
              onChange={(e) =>
                setNewUser({
                  ...newUser,
                  role: e.target.value as "student" | "teacher",
                })
              }
              fullWidth
              margin="normal"
            >
              <MenuItem value="student">Student</MenuItem>
              <MenuItem value="teacher">Teacher</MenuItem>
            </TextField>
            <Button variant="contained" onClick={handleAddUser}>
              Add User
            </Button>
          </Box>
        )}

        {activeTab === 1 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">Add Course</Typography>
            <TextField
              label="Name"
              value={newCourse.title}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setNewCourse({ ...newCourse, title: e.target.value })
              }
              fullWidth
              margin="normal"
            />
            <TextField
              label="Description"
              value={newCourse.description}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setNewCourse({ ...newCourse, description: e.target.value })
              }
              fullWidth
              margin="normal"
            />
            <Button variant="contained" onClick={handleAddCourse}>
              Add Course
            </Button>
          </Box>
        )}

        {activeTab === 2 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">Search Students</Typography>
            <TextField
              label="Name"
              value={searchName}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setSearchName(e.target.value)
              }
              fullWidth
              margin="normal"
            />
            <TextField
              label="Min Age"
              value={minAge}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setMinAge(e.target.value)
              }
              fullWidth
              margin="normal"
            />
            <Button variant="contained" onClick={handleSearch}>
              Search
            </Button>
            <List sx={{ mt: 2 }}>
              {searchResults.map((u) => (
                <ListItem key={u._id}>
                  {u.name} ({u.role}) - Age: {u.age}
                </ListItem>
              ))}
            </List>
          </Box>
        )}

        {activeTab === 3 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">All Users</Typography>
            <List>
              {users.map((u) => (
                <ListItem key={u._id}>
                  {u.name} ({u.role}) - Age: {u.age}
                </ListItem>
              ))}
            </List>
          </Box>
        )}

        {activeTab === 4 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">All Courses</Typography>
            <List>
              {courses.map((c) => (
                <ListItem key={c._id}>
                  {c.title} - {c.description}
                </ListItem>
              ))}
            </List>
          </Box>
        )}
      </Box>
    </Container>
  );
}