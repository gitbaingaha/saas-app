const express = require("express")
const app = express()

app.get("/", (req,res)=>{
 res.send("MCSP SaaS App Running")
})

app.listen(3000)