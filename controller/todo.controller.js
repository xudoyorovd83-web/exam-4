const { v4 } = require("uuid")
const { read_file, write_file } = require("../api/file-system")

const getAllTodos = async (req, res) => {
    try {
        const todos = read_file("todo.json")
        res.status(200), json(todos)

    } catch (error) {
        res.status(500).json({
            massage: error.massage
        })
    }
}
const addTodos = async (req, res) => {
    try {
        const { title, time} = req.body
        const todos = read_file("todo.json")
        todos.push({
            id: v4(),
            title,
            time,
            added_by:req.user.id
        })

        write_file("todo.json", todos)
        res.status(200).json({
            massage: "added"
        })
    } catch (error) {
        res.status(500).json({
            massage: error.massage
        })
    }
}

const updateTodos= async (req, res) => {
    try {
        const { id } = req.params
        const { title,time } = req.body
        const todos = read_file("todo.json")

        const foundedtodos = todos.find((item) => item.id === id)
        if (!foundedtodos) {
            return res.json({
                massage: "not found"
            })
        }
        if(foundedtodos.added_by !==req.user.id){
            return res.json({
                massage:"forbitten"
            })
        }

        todos.forEach((item, idx) => {
            if (item.id === id) {
                item.title=title|| item.title
                item.time=time||item.time

            }
        })
        write_file("todo.json", todos)
        res.status(200).json({
            massage: "update todos"
        })
    } catch (error) {
        res.status(500).json({
            massage: error.massage
        })
    }
}

const deleteTodos=async(req,res)=>{
    try{
        const{id}=req.params
        const todos=read_file("todo.json")
        const foundedtodos=todos.find((item)=>item.id===id)

        if(!foundedtodos){
            return res.json({
                massage:"not found"
            })
        }
        if(foundedtodos.added_by !==req.user.id){
            return res.json({
                massage:"forbitten"
            })
        }
        todos .forEach((item,idx)=>{
            if(item.id===id){
                todos.splice(idx,1)
            }
        })
        write_file("todo.json",todos)
        res.status(200).json({
            massage:"delete"
        })
    }catch (error){
        res.status(500).json({
            massage:error.massage
        })
    }
}
const add=(req,res)=>{
    const {id}=req.params
    const todos=read_file("todos.json")
    const founded = todos.find(item=>item.id===id)
 if(!founded){
   return res.status(404).json({message: "not found"})
 }
 if(founded.added_by !== req.user.id){
   return res.status(403).json({message: "forbidden"})
 }
 founded.completed =  !founded.completed
 write_file("todos.json",todos)
 res.json({
   message: " changed",
   founded
 })
}

module.exports={
    addTodos,
    getAllTodos,
    updateTodos,
    deleteTodos,
    add
}