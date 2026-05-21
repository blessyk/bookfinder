const express = require("express");
const router = express.Router();

const controller = require("../controllers/bookControllers");

// INSERT
router.post("/insertOne", controller.insertOne);
router.post("/insertMany", controller.insertMany);

// READ
router.get("/find", controller.findAll);
router.get("/findOne/:id", controller.findOne);

// UPDATE
router.put("/updateOne/:id", controller.updateOne);
router.put("/updateMany", controller.updateMany);

// DELETE
router.delete("/deleteOne/:id", controller.deleteOne);
router.delete("/deleteMany", controller.deleteMany);

module.exports = router;