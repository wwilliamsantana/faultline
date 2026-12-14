import { z } from "zod";

const text = z.string().trim().min(1);
const path = text.regex(/^(?:[\w-]+\/)*[\w-]+\.js$/);
const unique = (values: string[]) => new Set(values).size === values.length;

export const challengeSchema = z.strictObject({
  id: text.regex(/^BUG-\d{3}$/),
  slug: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: text,
  company: text,
  difficulty: z.enum(["easy", "medium", "hard"]),
  severity: z.enum(["low", "medium", "high", "critical"]),
  category: text,
  language: z.literal("javascript"),
  description: text,
  expectedBehavior: text,
  actualBehavior: text,
  estimatedMinutes: z.int().positive(),
  files: z.array(z.strictObject({
    path, content: z.string().refine(value => value.trim().length > 0),
    editable: z.boolean(),
  })).min(1),
  entrypoint: path,
  target: text.regex(/^[a-zA-Z]\w{0,63}$/),
  logs: z.array(text).min(1),
  hints: z.array(text).min(2),
  tests: z.array(z.strictObject({
    id: text, title: text, args: z.array(z.json()), expected: z.number(),
  })).min(1).max(32),
  explanation: text,
}).refine(c => unique(c.files.map(f => f.path)), "Duplicate file path")
  .refine(c => c.files.some(f => f.path === c.entrypoint && f.editable),
    "Missing editable entrypoint")
  .refine(c => unique(c.tests.map(t => t.id)), "Duplicate test ID");

export type Challenge = z.infer<typeof challengeSchema>;

export const catalogSchema = z.array(challengeSchema)
  .refine(items => unique(items.map(c => c.id)), "Duplicate challenge ID")
  .refine(items => unique(items.map(c => c.slug)), "Duplicate slug");
