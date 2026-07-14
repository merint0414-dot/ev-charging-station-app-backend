const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://Merin:merin1234@ac-57kints-shard-00-00.1jikayo.mongodb.net:27017,ac-57kints-shard-00-01.1jikayo.mongodb.net:27017,ac-57kints-shard-00-02.1jikayo.mongodb.net:27017/chargingdb?ssl=true&replicaSet=atlas-q39jjp-shard-0&authSource=admin&appName=Cluster0")
.then(() => {
    console.log("mongodb connected")
})
.catch((error) => {
    console.log(error)
})

const Booking = mongoose.model("Bookings", new mongoose.Schema({

    bookingId: String,
    ownerName: String,
    email: String,
    phone: String,
    vehicleRegistrationNumber: String,
    vehicleBrand: String,
    vehicleModel: String,
    batteryCapacity: String,
    connectorType: String,
    chargingDate: String,
    timeSlot: String,
    estimatedUnits: String,
    chargingBayNumber: String

}))


app.get("/test", (req, res) => {
    res.send("Hello")
})

app.post("/view-Booking", async (req, res) => {
    const Bookings = await Booking.find()
    res.json(Bookings)
})

app.post("/add-Booking", (req, res) => {
    Booking.create(req.body)
    res.json({
        "status": "success"
    })
})

app.listen(3000, () => {
    console.log("Server started")
})