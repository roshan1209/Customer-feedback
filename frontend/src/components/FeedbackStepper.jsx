import React from 'react';
import { useSelector } from 'react-redux';
import { Stepper, Step, StepLabel, Box } from '@mui/material';
import StepCustomerInfo from './StepCustomerInfo';
import StepPurchaseDetails from './StepPurchaseDetails';
import StepRatings from './StepRatings';
import StepSignature from './StepSignature';

const steps = ['Customer Info', 'Purchase Details', 'Ratings', 'Signature'];

export default function FeedbackStepper() {
    const { step } = useSelector((state) => state.feedback);

    const renderStep = () => {
        switch (step) {
            case 0: return <StepCustomerInfo />;
            case 1: return <StepPurchaseDetails />;
            case 2: return <StepRatings />;
            case 3: return <StepSignature />;
            default: return <StepCustomerInfo />;
        }
    };

    return (
        <Box sx={{ width: '100%' }}>
            <Stepper activeStep={step} alternativeLabel sx={{ mb: 4 }}>
                {steps.map((label) => (
                    <Step key={label}><StepLabel>{label}</StepLabel></Step>
                ))}
            </Stepper>

            <Box>{renderStep()}</Box>
        </Box>
    );
}
