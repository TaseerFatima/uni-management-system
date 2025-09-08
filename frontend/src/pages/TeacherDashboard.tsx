import React, { useEffect, useState } from 'react'
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  List,
  ListItem,
  Tabs,
  Tab,
} from "@mui/material";
import API from "../api"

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

function TeacherDashboard() {
  const[courses , setCourses] = useState<Course[]>([]);
  const[newCourse , setNewCourse] = useState<Course>({_id:"",title: "",description: ""});
  const[users , setUsers] = useState<User[]>([]);
  const[activeTab, setActiveTab] = useState<number>(0); 
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [searchName, setSearchName] = useState<string>("");
  const [minAge, setMinAge] = useState<string>("");

  const fetchUsers = async () => {
  const res = await API.get<User[]>("/users");
  const onlyStudents = res.data.filter((u: any) => u.role === "student");
  setUsers(onlyStudents);
  };

  const fetchCourses = async ()=>{
  const res = await API.get<Course[]>("./courses");
  setCourses(res.data);
  }

    useEffect(()=>{
      fetchUsers();
      fetchCourses();
    },[]);

 const handleAddCourse = async () => {
    try {
      await API.post("/courses/add", {
        title: newCourse.title,
        description: newCourse.description,
      });
      alert("New course added successfully!");
      setNewCourse({ _id: "", title: "", description: "" });
      fetchCourses();
    } catch (err) {
      alert("Failed to add course!");
    }
  };

  const handleSearch = async () => {
    try {
      const res = await API.get<User[]>(
        `/users?name=${searchName}&minAge=${minAge}`
      );
      setSearchResults(res.data.filter((u) => u.role === "student"));
    } catch (err) {
      alert("Search failed!");
    }
  }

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
          Teacher Portal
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
          <Tab label="Add Course" />
          <Tab label="Search Student" />
          <Tab label="All Students" />
          <Tab label="All Courses" />
        </Tabs>
      </Box>

      <Box>
        {activeTab === 0 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">Add Course</Typography>
            <TextField
              label="Name"
              value={newCourse.title}
              onChange={(e) =>
                setNewCourse({ ...newCourse, title: e.target.value })
              }
              fullWidth
              margin="normal"
            />
            <TextField
              label="Description"
              value={newCourse.description}
              onChange={(e) =>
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

        {activeTab === 1 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">Search Students</Typography>
            <TextField
              label="Name"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Min Age"
              value={minAge}
              onChange={(e) => setMinAge(e.target.value)}
              fullWidth
              margin="normal"
            />
            <Button variant="contained" onClick={handleSearch}>
              Search
            </Button>
            {searchResults.length > 0 ? (
              <List sx={{ mt: 2 }}>
                {searchResults.map((u) => (
                  <ListItem key={u._id}>
                    {u.name} ({u.role}) - Age: {u.age}
                  </ListItem>
                ))}
              </List>
            ) : (
              <p>No students found.</p>
            )}
          </Box>
        )}

        {activeTab === 2 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">All Students</Typography>
            <List>
              {users.map((u) => (
                <ListItem key={u._id}>
                  {u.name} ({u.role}) - Age: {u.age}
                </ListItem>
              ))}
            </List>
          </Box>
        )}

        {activeTab === 3 && (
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
export default TeacherDashboard
