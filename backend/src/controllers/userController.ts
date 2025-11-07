import { NextFunction, Request, Response } from "express";
import { PrismaClient, User, UserRole } from "@prisma/client";
import { ZodError } from "zod";
import bcrypt from "bcrypt";
import { userSchema } from "../utils/validator";
import { Messages } from "../config/messages";
import { success } from "../middlewares/responseHandler";

const prisma = new PrismaClient();

export const getUser = async (req: Request, res: Response) => {
  const customers = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
    orderBy: {
      id: "desc",
    },
  });
  return success(res, "", customers);
};

export const storeUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password, role } = req.body;

    const userRole: UserRole = role !== "" ? role : "Admin";
    userSchema.parse({ name, email, password });

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword, role: userRole },
    });

    return success(res, Messages.user.created, user);
  } catch (error: any) {
    if (error instanceof ZodError) {
      next(error);
    } else {
      next(new Error(Messages.common.failed));
    }
  }
};
