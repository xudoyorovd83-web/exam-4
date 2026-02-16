const {Router} =require("express")
const{
    getAllTodos,
    updateTodos,
    deleteTodos,
    addTodos,
    add
}=require("../controller/todo.controller")



const authorization=require("../middleware/authorization")

const todosRouter=Router()

todosRouter.get("/get_all_todos",authorization,getAllTodos)
todosRouter.post("/add_todos",authorization,addTodos)
todosRouter.put("/update_todos/:id",authorization,updateTodos)
todosRouter.delete("/delete_todos/:id",authorization,deleteTodos)
todosRouter.patch("/add",authorization,add)
module.exports=todosRouter