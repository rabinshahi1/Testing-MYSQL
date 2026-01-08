const express = require('express');
const router = express.Router();
const {handleGetAllUsers
    ,handleGetSingleUser,
    handleCreateSingleUser,
handleDeleteSingleUser,
handleUpdateSingleUser}=require("../controllers/users.controllers")


router.route("/").get(handleGetAllUsers).post(handleCreateSingleUser);;
router.route("/:id").get(handleGetSingleUser).put(handleUpdateSingleUser).delete(handleDeleteSingleUser);

module.exports = router;