import { NextFunction, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import multer from "multer";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import { Messages } from "../config/messages";
import { ZodError } from "zod";
const prisma = new PrismaClient();

// Multer Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, uuidv4() + path.extname(file.originalname));
  },
});

export const upload = multer({ storage });

export const uploadFile = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.file) {
    return next(new Error(Messages.common.noFile));
  }

  try {
    return res
      .status(200)
      .json({ message: Messages.common.fileUpload, url: req.file.filename });
  } catch (error: any) {
    if (error instanceof ZodError) {
      return next(error);
    } else {
      return next(new Error(Messages.common.failed));
    }
  }
};
