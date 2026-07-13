import { z } from "zod";

export const searchQuerySchema = z.object({
  query: z.string().trim().min(3, "Query must be at least 3 characters long"),
});

export type SearchQueryInput = z.infer<typeof searchQuerySchema>;
