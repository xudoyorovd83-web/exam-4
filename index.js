const express=require("express")
require("dotenv").config()
const cors=require("cors")

const todosRouter=require("./routes/todo.routes")
const addRouter=require("./routes/register.routes")


const app=express()
const PORT=procces.env.PORT ||3000
app.use(cors())
app.use(express.json())

app.use(todosRouter)
app.use(addRouter)


app.listen(PORT,()=>{
    console.log("server is running", PORT);
    
})