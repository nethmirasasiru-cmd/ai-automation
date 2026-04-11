const mongoose = require("mongoose");

// MongoDB Atlas connection string
const mongoURI = 'mongodb+srv://snsgaming0_db_user:Teddy%40138062540@cluster0.yfte4p6.mongodb.net/sample_mflix?retryWrites=true&w=majority';

const OrderSchema = new mongoose.Schema({
  name: String,
  product: String,
  phone: String,
  status: String
});

const Order = mongoose.model("Order", OrderSchema);

async function addSampleData() {
  try {
    await mongoose.connect(mongoURI); // Removed deprecated options
    console.log("Connected to MongoDB");

    const sampleOrders = [
      { name: "John Doe", product: "T-Shirt", phone: "1234567890", status: "pending" },
      { name: "Jane Smith", product: "Hoodie", phone: "0987654321", status: "shipped" },
      { name: "Alice Johnson", product: "Cap", phone: "1122334455", status: "delivered" }
    ];

    // Ensure the collection exists by creating it if necessary
    const existingOrders = await Order.find();
    if (existingOrders.length === 0) {
      await Order.insertMany(sampleOrders);
      console.log("Sample data added successfully");
    } else {
      console.log("Orders already exist in the database. No new data added.");
    }

    mongoose.connection.close();
  } catch (error) {
    console.error("Error adding sample data:", error);
    mongoose.connection.close();
  }
}

addSampleData();