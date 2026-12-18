import express from 'express'
import connectDB from "./config/db.js"
import employeeRoutes from "./routes/employee.routes.js"

const app= express()

//connect to database
connectDB()
app.use(express.json())
app.use("/api/v1/employees",employeeRoutes)

app.listen(process.env.PORT,()=>{
    console.log("Server is running...")
})
