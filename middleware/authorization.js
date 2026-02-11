const jwt=require("jsonwebtoken")

module.exports=function(req,res,next){
    try{
        const authorization=req.headers.authorization
        if(!authorization){
            return res.status(401).json({
                massage:"token not found"
            })
        }
        const token=authorization.split(" ")[1]
        const decode=jwt.verify(token.process.env.SECRET)
        req.user=decode
    }catch (error){
        return res.status(500).json({
            massage:error.massage
        })
    }
}