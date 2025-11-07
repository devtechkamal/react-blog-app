import { NextFunction, Request, Response } from "express";
import { PrismaClient, User, UserRole } from "@prisma/client";
import { ZodError } from "zod";
import bcrypt from "bcrypt";
import { accountSchema } from "../utils/validator";
import { Messages } from "../config/messages";
import { success } from "../middlewares/responseHandler";
import { AuthRequest } from "../middlewares/authenticate";

const prisma = new PrismaClient();

export const getAccount = async (req: Request, res: Response) => {
  const accounts = await prisma.account.findMany({
    select: {
      id: true,
      name: true,
      admin: true,
      members: {
        include: {
          member: true,
        },
      },
      createdAt: true,
    },
    orderBy: {
      id: "desc",
    },
  });
  return success(res, "", accounts);
};

export const storeAccount = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const _request = req as AuthRequest;
    const { name } = req.body;

    accountSchema.parse({ name });

    const account = await prisma.account.create({
      data: { name, adminId: _request.userId },
    });

    await prisma.accountMember.create({
      data: { accountId: account.id, memberId: _request.userId },
    });

    return success(res, Messages.account.created, account);
  } catch (error: any) {
    console.log(error);

    if (error instanceof ZodError) {
      next(error);
    } else {
      next(new Error(Messages.common.failed));
    }
  }
};
