import { z } from "zod";
import { eq } from "drizzle-orm";
import { base } from "../__core/app";
import { authed } from "../middleware/auth";
import { db } from "../database";
import * as schema from "../database/schema";

const memberInput = z.object({
  name: z.string().min(1),
  role: z.string().default(""),
  bio: z.string().default(""),
  photoUrl: z.string().nullable().default(null),
  sortOrder: z.number().int().default(0),
});

export const team = {
  list: base.handler(async () => {
    return db
      .select()
      .from(schema.teamMembers)
      .orderBy(schema.teamMembers.sortOrder);
  }),

  create: authed.input(memberInput).handler(async ({ input }) => {
    const [row] = await db.insert(schema.teamMembers).values(input).returning();
    return row;
  }),

  update: authed
    .input(memberInput.partial().extend({ id: z.number().int() }))
    .handler(async ({ input }) => {
      const { id, ...values } = input;
      const [row] = await db
        .update(schema.teamMembers)
        .set(values)
        .where(eq(schema.teamMembers.id, id))
        .returning();
      return row;
    }),

  delete: authed
    .input(z.object({ id: z.number().int() }))
    .handler(async ({ input }) => {
      await db.delete(schema.teamMembers).where(eq(schema.teamMembers.id, input.id));
      return { ok: true };
    }),
};
