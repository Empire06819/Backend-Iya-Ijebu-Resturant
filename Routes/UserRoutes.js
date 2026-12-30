const express = require("express");
const router = express.Router();
const { createUser, loginUser, getUser } = require("../Controller/UserService");

router.post("/create", createUser);
router.post("/login", loginUser);
router.get("/profile/:id", getUser);
module.exports = router;