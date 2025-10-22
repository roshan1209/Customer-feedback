import React, { useEffect, useState } from "react";
import { getAllFeedback } from "../service/api";
import {
    Container,
    Typography,
    Paper,
    Grid,
    CircularProgress,
} from "@mui/material";

export default function AdminView() {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                const { data } = await getAllFeedback();
                console.log(data);
                setFeedbacks(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchFeedbacks();
    }, []);

    if (loading)
        return (
            <Container sx={{ textAlign: "center", mt: 5 }}>
                <CircularProgress />
            </Container>
        );

    return (
        <Container sx={{ mt: 5 }}>
            <Typography variant="h4" gutterBottom>
                Admin Dashboard
            </Typography>

            {feedbacks.length === 0 ? (
                <Typography>No feedback submissions yet.</Typography>
            ) : (
                <Grid container spacing={3}>
                    {feedbacks.map((fb, index) => (
                        <Grid item xs={12} key={index}>
                            <Paper sx={{ p: 3 }}>
                                <Typography variant="h6">
                                    {fb.full_name} ({fb.email})
                                </Typography>
                                <Typography variant="body1" sx={{ mt: 1 }}>
                                    <strong>Comments:</strong> {fb.feedback_text}
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 1 }}>
                                    <strong>Rating:</strong> {fb.overall_experience}/5
                                </Typography>
                                {fb.signature && (
                                    <img
                                        src={fb.signature}
                                        alt="Signature"
                                        style={{ marginTop: "10px", width: "240px", height: "240px", border: "1px solid #ccc" }}
                                    />
                                )}
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Container>
    );
}
