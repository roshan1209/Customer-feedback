import dotenv from 'dotenv';
import app from './app.js';
import sequelize from './config/db.js';


dotenv.config();


const PORT = process.env.PORT || 8080;


(async () => {
    try {
        await sequelize.authenticate();
        console.log('DB connection OK');
        await sequelize.sync({ alter: true });
        console.log('Models synced');


        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (err) {
        console.error('Failed to start', err);
        process.exit(1);
    }
})();