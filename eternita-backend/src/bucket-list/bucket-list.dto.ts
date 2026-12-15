import { z } from "zod";

export const bucketItemStatusSchema = z.enum(["open", "done"]);
export type BucketItemStatus = z.infer<typeof bucketItemStatusSchema>;

export const createBucketListItemSchema = z.object({
  title: z.string().trim().min(1).max(200),
  notes: z.string().trim().max(2000).optional(),
}).strict();
export type CreateBucketListItemDto = z.infer<typeof createBucketListItemSchema>;

export const updateBucketListItemSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  notes: z.string().trim().max(2000).optional(),
  status: bucketItemStatusSchema.optional(),
}).strict().refine(
  (value) => value.title !== undefined || value.notes !== undefined || value.status !== undefined,
  { message: "Provide at least one field to update" },
);
export type UpdateBucketListItemDto = z.infer<typeof updateBucketListItemSchema>;

export const listBucketListQuerySchema = z.object({
  status: bucketItemStatusSchema.optional(),
}).strict();
export type ListBucketListQuery = z.infer<typeof listBucketListQuerySchema>;

export const bucketListAccessSchema = z.object({
  enabled: z.boolean(),
}).strict();
export type BucketListAccessDto = z.infer<typeof bucketListAccessSchema>;
