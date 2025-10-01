const express = require("express");

const {
    fetchSmartContract
} = require("../controllers/smartContractController");

const router = express.Router();

router.route("/:contract").get(fetchSmartContract);

module.exports = router;

