import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Button, Typography, Container, Paper } from "@mui/material";
import FeedbackStepper from "./components/FeedbackStepper";
import AdminView from "./pages/AdminViewPage";
import './index.css';

function App() {
    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Customer Feedback System
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Paper sx={{ p: 3 }}>
                    <Routes>
                        <Route path="/" element={<FeedbackStepper />} />
                        <Route path="/admin" element={<AdminView />} />
                    </Routes>
                </Paper>
            </Container>
        </>
    );
}

export default App;
