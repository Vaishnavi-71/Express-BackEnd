const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())

app.get("/", (req, res) => {

  res.json({
    message: "Server Working"
  })

})

app.get("/users", (req, res) => {

  res.json([
    { id: 1, name: "Vaishnavi" },
    { id: 2, name: "Induja" },
    { id: 3, name: "Chandrashekar"},
    { id: 4, name: "Bharath"},
    { id: 5, name: "Meghana"}
  ])

})

module.exports = app