import express, { type Router } from "express";
import {
  api,
  api1,
  api2,
  api3,
  api4,
  api5,
  hello,
  help,
  home,
} from "../controller/api.controller.js";

const router: Router = express.Router();

router.use(express.urlencoded({ extended: true }));

router.route("/").get(home);



router.route("/hello").get(hello);

router.route("/api").get(api);
router.route("/api1").get(api1);
router.route("/api2").get(api2);
router.route("/api3").get(api3);
router.route("/api4").get(api4);
router.route("/api5").get(api5);

router.route("/help").get(help);

export { router as apiRouter };
