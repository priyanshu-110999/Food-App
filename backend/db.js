const mongoose = require('mongoose');
const mongoURI = 'mongodb+srv://gofood:mern123@cluster0.cyctw5j.mongodb.net/gofoodmern';

const connectToMongoDB = async () => {
    try {
        await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });
        console.log('Connected to MongoDB');
        await fetchData();
    } catch (error) {
        console.error('Error connecting to MongoDB:', error.message);
    } finally {
        mongoose.connection.close();
    }
    
};

// Example of using the fetchData function
const fetchData = async () => {
    try {
        const FoodItem = mongoose.connection.db.collection('food_items');
        const data = await FoodItem.find({}).toArray();

        const foodCategory = mongoose.connection.db.collection('food_category');
        const catData = await foodCategory.find({}).toArray();

        global.food_items=data;
        global.foodCategory=catData;
        
        return { food_items: data, food_category: catData };
    } catch (error) {
        console.error('Error fetching data:', error.message);
        throw error; // Rethrow the error for higher-level handling
    }
};


module.exports = connectToMongoDB;
