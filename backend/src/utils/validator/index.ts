import { z } from "zod";

export const userSchema = z.object({
  name: z.string(),
  email: z.string(),
  password: z.string(),
});

export const accountSchema = z.object({
  name: z.string(),
});

export const accountMemberSchema = z.object({
  accountId: z.number(),
  memberId: z.number(),
});

export const expenseSchema = z.object({
  item: z.string(),
  amount: z.string(),
  date: z.string(),
  accountId: z.number(),
});

export const appointmentSchema = z.object({
  appointmentDate: z.string(),
  reason: z.string(),
  doctorId: z.number(),
  patientId: z.number(),
});

export const categorySchema = z.object({
  name: z.string(),
});

export const productSchema = z.object({
  name: z.string(),
  description: z.string(),
  price: z.number().multipleOf(0.01),
  quantity: z.number(),
  categoryId: z.number(),
});
