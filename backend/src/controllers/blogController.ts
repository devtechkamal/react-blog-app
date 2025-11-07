import { NextFunction, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { success } from "../middlewares/responseHandler";

const prisma = new PrismaClient();

export const getBlog = async (req: Request, res: Response) => {
  const accounts = await prisma.blog.findMany({
    orderBy: {
      id: "desc",
    },
  });
  return success(res, "", accounts);
};
