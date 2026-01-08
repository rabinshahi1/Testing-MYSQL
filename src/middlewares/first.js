const logReq =(req,res,next)=>
{
     console.log("Hey this is the middle ware")

    
        req.name="rabin shahi"
        next()
    }
   


module.exports ={logReq,};