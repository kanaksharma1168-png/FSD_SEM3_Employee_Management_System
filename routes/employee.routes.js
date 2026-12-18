import express from 'express'
const rounter=express.Router()
import { getEmployees } from '../controllers/employee.js'

router.get("/",getEmployees)
router.post("/",createEmployee)
router.get("/:id",getEmployeeByid)
router.put("/",updateEmployee)
router.delete("/",deleteEmployee)