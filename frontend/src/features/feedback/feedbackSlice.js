import { createSlice } from '@reduxjs/toolkit';

// Load initial state from localStorage if available
const savedForm = JSON.parse(localStorage.getItem('feedbackForm'));

const initialState = {
    step: savedForm?.step || 0,
    submitted: false,
    full_name: savedForm?.full_name || '',
    email: savedForm?.email || '',
    phone: savedForm?.phone || '',
    date_of_purchase: savedForm?.date_of_purchase || new Date().toISOString().split('T')[0],
    products_purchased: savedForm?.products_purchased || [],
    feedback_text: savedForm?.feedback_text || '',
    product_quality: savedForm?.product_quality || 0,
    staff_friendliness: savedForm?.staff_friendliness || 0,
    overall_experience: savedForm?.overall_experience || 0,
    signature: savedForm?.signature || '',
};

const feedbackSlice = createSlice({
    name: 'feedback',
    initialState,
    reducers: {
        updateField: (state, action) => {
            const { field, value } = action.payload;
            state[field] = value;

            // Persist form state to localStorage
            const { step, submitted, ...formData } = state; // exclude step & submitted
            localStorage.setItem('feedbackForm', JSON.stringify(formData));
        },
        nextStep: (state) => {
            if (state.step < 4) state.step += 1; // max step 4
            localStorage.setItem('feedbackForm', JSON.stringify({ ...state, step: state.step }));
        },
        prevStep: (state) => {
            console.log('Previous step from step:', state.step);
            state.step -= 1; // min step 1
            localStorage.setItem('feedbackForm', JSON.stringify({ ...state, step: state.step }));
        },
        resetForm: (state) => {
            Object.assign(state, initialState);
            localStorage.removeItem('feedbackForm'); // clear stored form
        },
        setSubmitted: (state, action) => {
            state.submitted = action.payload;
        },
        loadFormFromStorage: (state) => {
            const stored = JSON.parse(localStorage.getItem('feedbackForm'));
            if (stored) {
                Object.assign(state, { ...state, ...stored });
            }
        },
    },
});

export const { updateField, nextStep, prevStep, resetForm, setSubmitted, loadFormFromStorage } =
    feedbackSlice.actions;

export default feedbackSlice.reducer;
