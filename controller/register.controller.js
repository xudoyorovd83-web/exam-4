const { v4 } = require("uuid")
const { read_file, write_file } = require("../api/file-system")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body
       
        const users = read_file("register.json")
        const foundedUser = users.find((item) =>  item.email === email )

        if (foundedUser) {
            return res.status(400).json({
                massage: "user already exist"
            })
        }
        const hash=await bcrypt.hash(password,12)
        const newUser = {
            id: v4(),
            username,
            email,
            password:hash,
        }
        users.push(newUser)
        write_file("register.json", users)
        res.status(200).json({
            massage: "registred",
            user: newUser
        })

    } catch (error) {
        res.status(500).json({ massage: error.massage })

    }

}

const login= async(req,res)=>{
    try{
        const{email,password}=req.body
        const foundedUser = users.find((item) =>  item.email === email )

        if (!foundedUser) {
            return res.status(400).json({
                massage: "user not found"
            })
        }
        const decode=await bcrypt.compare(password,foundedUser.password)

        if(decode){
            const token =jwt.sign(
                {role:foundedUser.role,email,email:foundedUser.email,id:foundedUser.id},
                procces.env.SECRET,
                {
                    expiresIn:"1h",

                },

            )
            return res.status(200).json({
                massage:"registred",
                token,
            })
        }else{
            return res.status(200).json({
                massage:"succes"
            })
        }
        
    }catch(error){
        res.ststus(500).json({massage:error.massage})
    }
}
module.exports={register,login
}