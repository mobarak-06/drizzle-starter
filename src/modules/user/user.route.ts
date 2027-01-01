import { Router } from "express";
import * as userController from "./user.controller";

export const userRouter = Router();

userRouter.post("/", userController.createUser);
userRouter.get("/", userController.getAllUser);
userRouter.get("/:id", userController.getUserById);
