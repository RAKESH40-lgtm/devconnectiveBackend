import express, { type Express, type Request, type Response } from "express";

const profileRouter = express.Router();
const { userAuth } = require("../middlewares/auth");
const bcrypt = require("bcrypt");
const { profileRequestValidate } = require("../utils/validate");
profileRouter.get(
  "/profile/view",
  userAuth,
  async (req: Request, res: Response) => {
    try {
      res.json({
        message: `${req?.user.firstName} updated successfully`,
        updatedData: req?.user,
      });
    } catch (error) {
      res.status(401).send(`Can't give further details : ${error}`);
    }
  },
);

profileRouter.patch(
  "/profile/edit",
  userAuth,
  async (req: Request, res: Response) => {
    try {
      if (!profileRequestValidate(req.body)) {
        throw new Error("Something went wrong !! ");
      }

      const userInfo = req.user;
      console.log(userInfo);
      Object.keys(req.body).forEach((key) => {
        userInfo[key] = req.body[key];
      });
      await userInfo.save();
      res.json({
        message: `${userInfo.firstName} updated successfully`,
        updatedData: userInfo,
      });
    } catch (error) {
      res.status(401).send(`Can't give further details : ${error}`);
    }
  },
);

profileRouter.patch(
  "/profile/password",
  userAuth,
  async (req: Request, res: Response) => {
    try {
      const userInfo = req.user;
      const { existingPassword, updatingPassword } = req.body;
      const isAuth = await bcrypt.compare(existingPassword, userInfo?.passWord);
      if(!isAuth){
        throw new Error("Invalid credentials")
      }
      const passwordHash = await bcrypt.hash(updatingPassword, 10);
      userInfo.passWord =passwordHash
      await userInfo.save()
      res.json({
        message: `${userInfo.firstName} password updated successfully`,
      });
    } catch (error) {
      res.status(401).send(`Can't give further details : ${error}`);
    }
  },
);

module.exports = { profileRouter };
