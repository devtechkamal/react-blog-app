import { NextFunction, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { ZodError } from "zod";
import { accountMemberSchema, accountSchema } from "../utils/validator";
import { Messages } from "../config/messages";
import { success } from "../middlewares/responseHandler";
import { AuthRequest } from "../middlewares/authenticate";

const prisma = new PrismaClient();

export const getAccountMember = async (req: Request, res: Response) => {
  const accounts = await prisma.accountMember.findMany({
    where: {
      accountId: Number(req.params.accountId),
    },
    orderBy: {
      id: "desc",
    },
    include: {
      account: true,
      member: true,
    },
  });
  return success(res, "", accounts);
};

export const storeAccountMember = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { accountId, memberId } = req.body;

    accountMemberSchema.parse({ accountId, memberId });

    const account = await prisma.accountMember.create({
      data: { accountId, memberId },
    });

    return success(res, Messages.accountMember.added, account);
  } catch (error: any) {
    console.log(error);

    if (error instanceof ZodError) {
      next(error);
    } else {
      next(new Error(Messages.common.failed));
    }
  }
};
