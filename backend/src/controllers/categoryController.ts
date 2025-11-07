import { NextFunction, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { success } from "../middlewares/responseHandler";
import { categorySchema } from "../utils/validator";
import { AuthRequest } from "../middlewares/authenticate";
import { Messages } from "../config/messages";
import { ZodError } from "zod";

const prisma = new PrismaClient();

export const getCategory = async (req: Request, res: Response) => {
  const accounts = await prisma.category.findMany({
    orderBy: {
      id: "desc",
    },
  });
  return success(res, "", accounts);
};


export const storeCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, slug } = req.body;

    categorySchema.parse({ name });

    const category = await prisma.category.create({
      data: { name, slug },
    });

    return success(res, Messages.created, category);
  } catch (error: any) {
    console.log(error);

    if (error instanceof ZodError) {
      next(error);
    } else {
      next(new Error(Messages.common.failed));
    }
  }
};