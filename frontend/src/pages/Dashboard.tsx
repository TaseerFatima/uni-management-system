import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";

const pages:string[] = [
  "About",
  "Administeration",
  "Faculties",
  "Directorates",
  "Conferences",
  "Admission",
  "Centers",
];

function Dashboard() {
  return (
    <Container maxWidth="lg">
      
      <Box
        sx={{
          display: "flex",
         justifyContent: "space-between", 
          mt: 4,
        }}
      >
    
        <Box
          component="img"
          src="/gcwuf.png"
          alt="GCWUF Logo"
          sx={{ height: 80 , mt:6, mr:5}}
        />

        <Box sx={{ display: "flex", gap: 2 ,mt:6 }}>
          {pages.map((page) => (
            <Button key={page} sx={{ color: "#234CA8", fontWeight: "bold" }}>
              {page}
            </Button>
          ))}
        </Box>
      </Box>

          <Box
        sx={{
          width: 400,
          minHeight: 200,
          borderRadius: 1,
          bgcolor: "#BF5700",
          mt: 10,
          mx: "auto",
          color: "white",
          p: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
          Portals
        </Typography>

      
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Button variant="contained" href="signup"  target="_blank" sx={{ bgcolor: "white", color: "#BF5700" }}>
           Admin Portal
          </Button>
          <Button variant="contained" href="signup"  target="_blank" sx={{ bgcolor: "white", color: "#BF5700" }}>
            Teacher Portal
          </Button>
          <Button variant="contained" href="signup" rel="noreferrer" target="_blank" sx={{ bgcolor: "white", color: "#BF5700" }}>
           Student Portal
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export default Dashboard;
