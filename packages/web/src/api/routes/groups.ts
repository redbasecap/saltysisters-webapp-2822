import { z } from "zod";
import { eq } from "drizzle-orm";
import { base } from "../__core/app";
import { authed } from "../middleware/auth";
import { db } from "../database";
import * as schema from "../database/schema";

/**
 * Privacy helper: never expose exact coordinates publicly.
 * Round to ~2 decimals (~1.1 km) and add a small deterministic offset per id
 * so a point can never be traced back to an address. The frontend renders
 * these only as a radius circle, never as an exact marker.
 */
function fuzzCoord(value: number, id: number, salt: number): number {
  const rounded = Math.round(value * 100) / 100;
  // deterministic pseudo-offset in range ~[-0.004, 0.004] (~±450 m)
  const seed = Math.sin(id * 999 + salt) * 10000;
  const offset = ((seed - Math.floor(seed)) - 0.5) * 0.008;
  return Math.round((rounded + offset) * 1000) / 1000;
}

const groupInput = z.object({
  name: z.string().min(1),
  region: z.string().min(1),
  description: z.string().default(""),
  lat: z.number(),
  lng: z.number(),
  radiusMeters: z.number().int().min(1000).max(50000).default(6000),
  contactEmail: z.string().email(),
  sortOrder: z.number().int().default(0),
});

export const groups = {
  // PUBLIC — returns only fuzzed coordinates + safe fields. No exact address.
  list: base.handler(async () => {
    const rows = await db
      .select()
      .from(schema.groups)
      .orderBy(schema.groups.sortOrder);
    return rows.map((g) => ({
      id: g.id,
      name: g.name,
      region: g.region,
      description: g.description,
      lat: fuzzCoord(g.lat, g.id, 1),
      lng: fuzzCoord(g.lng, g.id, 2),
      radiusMeters: g.radiusMeters,
      contactEmail: g.contactEmail,
    }));
  }),

  // ADMIN — full rows incl. exact coordinates for editing.
  listAdmin: authed.handler(async () => {
    return db.select().from(schema.groups).orderBy(schema.groups.sortOrder);
  }),

  create: authed.input(groupInput).handler(async ({ input }) => {
    const [row] = await db.insert(schema.groups).values(input).returning();
    return row;
  }),

  update: authed
    .input(groupInput.partial().extend({ id: z.number().int() }))
    .handler(async ({ input }) => {
      const { id, ...values } = input;
      const [row] = await db
        .update(schema.groups)
        .set(values)
        .where(eq(schema.groups.id, id))
        .returning();
      return row;
    }),

  delete: authed
    .input(z.object({ id: z.number().int() }))
    .handler(async ({ input }) => {
      await db.delete(schema.groups).where(eq(schema.groups.id, input.id));
      return { ok: true };
    }),
};
