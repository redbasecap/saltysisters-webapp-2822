import { z } from "zod";
import { eq } from "drizzle-orm";
import { base } from "../__core/app";
import { authed } from "../middleware/auth";
import { db } from "../database";
import * as schema from "../database/schema";

const founderInput = z.object({
  name: z.string().min(1),
  role: z.string().default(""),
  bio: z.string().default(""),
  photoUrl: z.string().nullable().default(null),
  sortOrder: z.number().int().default(0),
});

export const founders = {
  list: base.handler(async () => {
    return db.select().from(schema.founders).orderBy(schema.founders.sortOrder);
  }),

  create: authed.input(founderInput).handler(async ({ input }) => {
    const [row] = await db.insert(schema.founders).values(input).returning();
    return row;
  }),

  update: authed
    .input(founderInput.partial().extend({ id: z.number().int() }))
    .handler(async ({ input }) => {
      const { id, ...values } = input;
      const [row] = await db
        .update(schema.founders)
        .set(values)
        .where(eq(schema.founders.id, id))
        .returning();
      return row;
    }),

  delete: authed
    .input(z.object({ id: z.number().int() }))
    .handler(async ({ input }) => {
      await db.delete(schema.founders).where(eq(schema.founders.id, input.id));
      return { ok: true };
    }),
};
