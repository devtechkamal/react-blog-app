import { NextFunction, Request, Response } from "express";
import { PrismaClient, User, UserRole } from "@prisma/client";
import { ZodError } from "zod";
import bcrypt from "bcrypt";
import { expenseSchema, userSchema } from "../utils/validator";
import { Messages } from "../config/messages";
import { success } from "../middlewares/responseHandler";
import { AuthRequest } from "../middlewares/authenticate";
import { convertCapitalizeForm } from "../utils/functions";

const prisma = new PrismaClient();

export const getExpenses = async (req: Request, res: Response) => {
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

export const storeExpenses = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const _request = req as AuthRequest;
    const { item, description, amount, date, accountId } = req.body;

    expenseSchema.parse({ item, description, amount, date, accountId });

    const user = await prisma.expense.create({
      data: {
        item: convertCapitalizeForm(item),
        description,
        amount,
        date: new Date(),
        accountId,
        memberId: _request.userId,
      },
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
