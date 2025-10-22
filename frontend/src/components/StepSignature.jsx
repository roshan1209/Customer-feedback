import React, { useRef } from 'react';
import { Stack, Typography, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { updateField, prevStep, resetForm, setSubmitted } from '../features/feedback/feedbackSlice';
import {submitFeedback} from '../service/api';
import SignatureCanvas from 'react-signature-canvas';

export default function StepSignature() {
    const sigRef = useRef();
    const dispatch = useDispatch();
    const feedback = useSelector((state) => state.feedback);

    const handleSubmit = async () => {
        if (!sigRef.current || sigRef.current.isEmpty()) {
            alert('Please provide your signature');
            return;
        }

        // Directly use toDataURL() instead of getTrimmedCanvas()
        const signatureData = sigRef.current.toDataURL();
        dispatch(updateField({ field: 'signature', value: signatureData }));

        try {
            await submitFeedback( { ...feedback, signature: signatureData });
            dispatch(setSubmitted(true));
            dispatch(resetForm());
            localStorage.removeItem('feedbackForm');
            alert('✅ Feedback submitted successfully!');
        } catch (err) {
            console.error(err);
            alert('Submission failed.');
        }
    };

    return (
        <Stack spacing={2} alignItems="center">
            <Typography variant="h6">Please provide your signature</Typography>
            <SignatureCanvas
                ref={sigRef}
                canvasProps={{ width: 400, height: 150, style: { border: '1px solid #ccc' } }}
            />
            <Stack direction="row" spacing={2}>
                <Button variant="outlined" onClick={() => sigRef.current.clear()}>Clear</Button>
                <Button variant="outlined" onClick={() => dispatch(prevStep())}>Back</Button>
                <Button variant="contained" color="success" onClick={handleSubmit}>Submit</Button>
            </Stack>
        </Stack>
    );
}
