import Feedback from '../models/feedback.model.js';

export const createFeedback = async (req, res, next) => {
    try {
        const {
            full_name,
            email,
            phone,
            date_of_purchase,
            products_purchased,
            feedback_text,
            product_quality,
            staff_friendliness,
            overall_experience,
            signature,
        } = req.body;

        // Basic validation
        if (
            !full_name ||
            !email ||
            !phone ||
            !date_of_purchase ||
            !products_purchased ||
            !signature
        ) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        // Create feedback record
        const record = await Feedback.create({
            full_name,
            email,
            phone,
            date_of_purchase,
            products_purchased: JSON.stringify(products_purchased),
            feedback_text,
            product_quality,
            staff_friendliness,
            overall_experience,
            signature,
        });

        res.status(201).json({
            message: 'Feedback submitted successfully',
            id: record.id,
        });
    } catch (err) {
        next(err);
    }
};

// Get All Feedback
export const getAllFeedback = async (req, res, next) => {
    try {
        const list = await Feedback.findAll({
            order: [['createdAt', 'DESC']],
        });

        // Parse products_purchased
        const formatted = list.map((f) => ({
            id: f.id,
            full_name: f.full_name,
            email: f.email,
            phone: f.phone,
            date_of_purchase: f.date_of_purchase,
            products_purchased: JSON.parse(f.products_purchased || '[]'),
            feedback_text: f.feedback_text,
            product_quality: f.product_quality,
            staff_friendliness: f.staff_friendliness,
            overall_experience: f.overall_experience,
            signature: f.signature,
            createdAt: f.createdAt,
        }));

        res.json(formatted);
    } catch (err) {
        next(err);
    }
};
