import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    TextField,
    Checkbox,
    FormControlLabel,
    FormHelperText,
    Stack,
    Button,
} from '@mui/material';
import { updateField, nextStep, prevStep } from '../features/feedback/feedbackSlice';

export default function StepPurchaseDetails() {
    const dispatch = useDispatch();
    const feedback = useSelector((state) => state.feedback);

    const products_purchased = feedback.products_purchased || [];
    const { feedback_text } = feedback;

    const [errors, setErrors] = useState({ products: '', feedback_text: '' });

    const products = ['T-Shirt', 'Jeans', 'Jacket', 'Shoes', 'Accessories'];

    const handleCheckboxChange = (product) => {
        const updated = products_purchased.includes(product)
            ? products_purchased.filter((p) => p !== product)
            : [...products_purchased, product];
        dispatch(updateField({ field: 'products_purchased', value: updated }));

        // Clear error if at least one product selected
        if (updated.length > 0) setErrors((prev) => ({ ...prev, products: '' }));
    };

    const handleNext = () => {
        let valid = true;
        const newErrors = { products: '', feedback_text: '' };

        if (products_purchased.length === 0) {
            newErrors.products = 'Select at least one product';
            valid = false;
        }

        if (!feedback_text || feedback_text.trim().length < 1) {
            newErrors.feedback_text = 'Please provide feedback';
            valid = false;
        }

        setErrors(newErrors);

        if (valid) {
            dispatch(nextStep());
        }
    };

    return (
        <Stack spacing={2}>
            {products.map((product) => (
                <FormControlLabel
                    key={product}
                    control={
                        <Checkbox
                            checked={products_purchased.includes(product)}
                            onChange={() => handleCheckboxChange(product)}
                        />
                    }
                    label={product}
                />
            ))}
            {errors.products && <FormHelperText error>{errors.products}</FormHelperText>}

            <TextField
                label="Feedback"
                multiline
                rows={4}
                value={feedback_text || ''}
                onChange={(e) =>
                    dispatch(updateField({ field: 'feedback_text', value: e.target.value }))
                }
                error={!!errors.feedback_text}
                helperText={errors.feedback_text}
            />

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
