import { Router } from "express";
import * as wheelController from "./modules/wheel/wheel.controller";

const router = Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
  });
});

router.get("/wheel/segments", wheelController.getAllSegments);
router.post("/wheel/spin", wheelController.spin);
router.get("/wheel/balance", wheelController.getBalance);

export default router;
