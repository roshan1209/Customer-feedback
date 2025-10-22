import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';


const Feedback = sequelize.define('Feedback', {
    full_name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    date_of_purchase: { type: DataTypes.DATEONLY, allowNull: false },
    products_purchased: { type: DataTypes.TEXT, allowNull: false },
    feedback_text: { type: DataTypes.TEXT },
    product_quality: { type: DataTypes.INTEGER },
    staff_friendliness: { type: DataTypes.INTEGER },
    overall_experience: { type: DataTypes.INTEGER },
    signature: { type: DataTypes.TEXT('long') },
});


export default Feedback;