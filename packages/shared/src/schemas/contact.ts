import { z } from "zod";

export const ContactRequestSchema = z
  .object({
    name: z.string().trim().min(1).max(160),
    email: z.string().trim().email().max(320),
    phone: z.string().trim().min(1).max(40).optional(),
    message: z.string().trim().min(1).max(5_000),
    turnstileToken: z.string().trim().min(1).max(4_096),
    website: z.string().max(200).default(""),
  })
  .strict();

export const ContactArchiveRecordSchema = z
  .object({
    id: z.string().min(1).max(64),
    name: z.string().trim().min(1).max(160),
    email: z.string().trim().email().max(320),
    phone: z.string().trim().max(40).nullable(),
    message: z.string().trim().min(1).max(5_000),
    createdAt: z.iso.datetime(),
  })
  .strict();

export type ContactRequest = z.infer<typeof ContactRequestSchema>;
export type ContactArchiveRecord = z.infer<typeof ContactArchiveRecordSchema>;
