import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Rating, Button, Stack, Typography, FormHelperText } from '@mui/material';
import { updateField, nextStep, prevStep } from '../features/feedback/feedbackSlice';

export default function StepRatings() {
    const dispatch = useDispatch();
    const { product_quality, staff_friendliness, overall_experience } = useSelector(
        (state) => state.feedback
    );

    const [errors, setErrors] = useState({
        product_quality: '',
        staff_friendliness: '',
        overall_experience: '',
    });

    const validate = () => {
        const newErrors = {
            product_quality: !product_quality ? 'Please rate product quality' : '',
            staff_friendliness: !staff_friendliness ? 'Please rate staff friendliness' : '',
            overall_experience: !overall_experience ? 'Please rate overall experience' : '',
        };
        setErrors(newErrors);

        // Return true if no errors
        return !Object.values(newErrors).some((err) => err !== '');
    };

    const handleNext = () => {
        if (validate()) {
            dispatch(nextStep());
        }
    };

    return (
        <Stack spacing={3}>
            <Stack spacing={1}>
                <Typography>Product Quality</Typography>
                <Rating
                    value={product_quality || 0}
                    onChange={(e, v) => {
                        dispatch(updateField({ field: 'product_quality', value: v }));
                        if (v) setErrors((prev) => ({ ...prev, product_quality: '' }));
                    }}
                />
                {errors.product_quality && (
                    <FormHelperText error>{errors.product_quality}</FormHelperText>
                )}
            </Stack>

            <Stack spacing={1}>
                <Typography>Staff Friendliness</Typography>
                <Rating
                    value={staff_friendliness || 0}
                    onChange={(e, v) => {
                        dispatch(updateField({ field: 'staff_friendliness', value: v }));
                        if (v) setErrors((prev) => ({ ...prev, staff_friendliness: '' }));
                    }}
                />
                {errors.staff_friendliness && (
                    <FormHelperText error>{errors.staff_friendliness}</FormHelperText>
                )}
            </Stack>

            <Stack spacing={1}>
                <Typography>Overall Experience</Typography>
                <Rating
                    value={overall_experience || 0}
                    onChange={(e, v) => {
                        dispatch(updateField({ field: 'overall_experience', value: v }));
                        if (v) setErrors((prev) => ({ ...prev, overall_experience: '' }));
                    }}
                />
                {errors.overall_experience && (
                    <FormHelperText error>{errors.overall_experience}</FormHelperText>
                )}
            </Stack>

            <Stack direction="row" spacing={2}>
                <Button variant="outlined" onClick={() => dispatch(prevStep())}>
                    Back
                </Button>
                <Button variant="contained" onClick={handleNext}>
                    Next
                </Button>
            </Stack>
        </Stack>
    );
}
