import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { submitFeedback } from '../features/feedback/feedbackSlice';
import StepCustomerInfo from './StepCustomerInfo';
import StepPurchaseDetails from './StepPurchaseDetails';
import StepRatings from './StepRatings';
import StepSignature from './StepSignature';

const StepperForm = () => {
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        full_name: '',
        email: '',
        phone: '',
        date_of_purchase: '',
        products_purchased: [],
        feedback_text: '',
        product_quality: '',
        staff_friendliness: '',
        overall_experience: '',
        signature: '',
    });

    const dispatch = useDispatch();

    const handleNext = () => setStep(step + 1);
    const handlePrev = () => setStep(step - 1);

    const handleChange = (data) => setForm({ ...form, ...data });

    const handleSubmit = () => {
        dispatch(submitFeedback(form));
        alert('Feedback submitted successfully!');
        setStep(1);
        setForm({});
    };

    return (
        <div className="stepper">
            {step === 1 && <StepCustomerInfo data={form} onChange={handleChange} />}
            {step === 2 && <StepPurchaseDetails data={form} onChange={handleChange} />}
            {step === 3 && <StepRatings data={form} onChange={handleChange} />}
            {step === 4 && <StepSignature data={form} onChange={handleChange} />}

            <div className="actions">
                {step > 1 && <button onClick={handlePrev}>Back</button>}
                {step < 4 && <button onClick={handleNext}>Next</button>}
                {step === 4 && <button onClick={handleSubmit}>Submit</button>}
            </div>
        </div>
    );
};

export default StepperForm;
// Compare this snippet from frontend/src/components/StepCustomerInfo.js: