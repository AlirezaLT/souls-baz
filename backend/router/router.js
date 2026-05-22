import express from "express"
const router = express.Router()
import pageController from "../controller/pageController.js"


router.get("/",pageController.home);
router.get("/download",pageController.download);
router.get("/mode",pageController.mode);


export default router