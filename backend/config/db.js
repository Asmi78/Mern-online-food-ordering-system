import mongoose from  "mongoose";

export const connectDB = async()=>{
    await mongoose.connect('mongodb+srv://ashmitadhital38:9818283703@cluster0.uycbvwd.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}