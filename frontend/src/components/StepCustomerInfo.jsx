import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { TextField, Button, Stack } from '@mui/material';
import { updateField, nextStep } from '../features/feedback/feedbackSlice';

export default function StepCustomerInfo() {
    const dispatch = useDispatch();
    const { full_name, email, phone } = useSelector((state) => state.feedback);

    const [errors, setErrors] = useState({
        full_name: '',
        email: '',
        phone: '',
    });

    const validate = () => {
        let valid = true;
        const newErrors = { full_name: '', email: '', phone: '' };

        if (!full_name.trim()) {
            newErrors.full_name = 'Full name is required';
            valid = false;
        }

        if (!email.trim()) {
            newErrors.email = 'Email is required';
            valid = false;
        } else if (!/^[\w.-]+@[\w.-]+\.\w{2,}$/.test(email)) {
            newErrors.email = 'Enter a valid email';
            valid = false;
        }

        if (!phone.trim()) {
            newErrors.phone = 'Phone number is required';
            valid = false;
        } else if (!/^\d{10,15}$/.test(phone)) {
            newErrors.phone = 'Enter a valid phone number';
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    const handleNext = () => {
        if (validate()) {
            dispatch(nextStep());
        }
    };

    return (
        <Stack spacing={2}>
            <TextField
                label="Full Name"
                value={full_name}
                onChange={(e) =>
                    dispatch(updateField({ field: 'full_name', value: e.target.value }))
                }
                error={!!errors.full_name}
                helperText={errors.full_name}
            />
            <TextField
                label="Email Address"
                value={email}
                onChange={(e) =>
                    dispatch(updateField({ field: 'email', value: e.target.value }))
                }
                error={!!errors.email}
                helperText={errors.email}
            />
            <TextField
                label="Phone Number"
                value={phone}
                onChange={(e) =>
                    dispatch(updateField({ field: 'phone', value: e.target.value }))
                }
                error={!!errors.phone}
                helperText={errors.phone}
            />
            <Button variant="contained" onClick={handleNext}>
                Next
            </Button>
        </Stack>
    );
}
