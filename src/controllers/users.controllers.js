
const db = require("../config/db.js")
const handleGetAllUsers= async (req,res)=>
{
    try{
        const queryText="select * from testing.user"
    const [rows] =await db.query(queryText)
    res.status(200).json({"all_data":rows})
    }
    catch(err){
        res.status(400).json({"message":"Opps sorry ! "})
    }
}
const handleGetSingleUser=async (req,res)=>
{
    const id=req.params.id
    const queryText="select * from testing.user where id =?"
    try{
        const [row]=await db.query(queryText,id)
        res.status(200).json({"data":row})
 
    }
    catch(err){
            res.status(400).json({"message":"Opps sorry ! "})
    }
}

const handleCreateSingleUser= async (req,res)=>
{
 const {id,username , address,gender} =req.body;
    const queryText="insert into testing.user values(?,?,?,?)"
    const values=[id,username,address,gender]
   try{
    const [rows]=  await db.query(queryText,values);
    console.log(rows)
    res.json({"message": "Successfully inserted"})
   }
   catch(err)
   {
    console.log(err)
    res.json({"message":"Opps can't insert !"})
   }
}
const handleUpdateSingleUser=async (req,res)=>
{
    const {username}=req.body
    const values=[username,req.params.id]
    const queryText="update testing.user set username = ? where id =?"
    try{
        const [row]=await db.query(queryText,values)
        res.status(200).json({"message":"successfully upadeted the values"})
 
    }
    catch(err){
            res.status(400).json({"message":"Opps sorry ! "})
    }


}

const handleDeleteSingleUser=async (req,res)=>
{
    const id =req.params.id;
    const queryText="delete from testing.user where id =?"
    try{
        const [rows]= await db.query(queryText,id)
        res.status(200).json({"message":"deleted succesfully"})
    }
    catch(err){
        
      res.status(400).json({"message":"Opps sorry ! "})
    }
}

module.exports = {
    handleGetAllUsers,
    handleGetSingleUser,
    handleUpdateSingleUser,
    handleCreateSingleUser,
    handleDeleteSingleUser 
};