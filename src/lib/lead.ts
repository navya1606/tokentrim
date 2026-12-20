import { z } from "zod";

export const leadSchema = z.object({
  reportId: z.string().uuid(),

  email: z.string()
    .trim()
    .email("Enter a valid email address")
    .max(254)
    .toLowerCase(),

  company: z.string().trim().max(120).optional(),

  role: z.string().trim().max(80).optional(),

  spendBand: z.string().trim().max(50).optional(),

  intent: z.enum([
    "report",
    "call",
    "price_alert",
  ]),
});

export type Lead = z.infer<typeof leadSchema>;
