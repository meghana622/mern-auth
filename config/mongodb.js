import mongoose from "mongoose";
//const MONGODB_URL='mongodb+srv://bmeghana:meghana123@demo.jg8tq9g.mongodb.net'

const connectDB=async()=>{

    mongoose.connection.on('connected',()=>{console.log("Database connected")})

    await mongoose.connect(`${process.env.MONGODB_URI}/mern-auth`)
};


export default connectDB