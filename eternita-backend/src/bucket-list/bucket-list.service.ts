import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import type { Firestore } from "firebase-admin/firestore";
import type {
  BucketItemStatus,
  CreateBucketListItemDto,
  UpdateBucketListItemDto,
} from "./bucket-list.dto";

export interface BucketListItem {
  id: string;
  ownerId: string;
  title: string;
  notes?: string;
  status: BucketItemStatus;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface SharedBucketList {
  accessGranted: boolean;
  items: BucketListItem[];
}

function toIso(value: unknown): string {
  if (value && typeof (value as { toDate?: unknown }).toDate === "function") {
    return (value as { toDate(): Date }).toDate().toISOString();
  }
  if (value instanceof Date) return value.toISOString();
  return typeof value === "string" ? value : new Date(0).toISOString();
}

@Injectable()
export class BucketListService {
  constructor(private readonly db: Firestore) {}

  private items(ownerUid: string) {
    return this.db.collection("users").doc(ownerUid).collection("bucketList");
  }

  private toItem(ownerUid: string, id: string, data: FirebaseFirestore.DocumentData): BucketListItem {
    return {
      id,
      ownerId: ownerUid,
      title: String(data.title ?? ""),
      ...(typeof data.notes === "string" && data.notes ? { notes: data.notes } : {}),
      status: data.status === "done" ? "done" : "open",
      createdAt: toIso(data.createdAt),
      updatedAt: toIso(data.updatedAt),
      completedAt: data.completedAt ? toIso(data.completedAt) : null,
    };
  }

  private async assertOwner(uid: string): Promise<void> {
    const snapshot = await this.db.collection("users").doc(uid).get();
    if (!snapshot.exists || snapshot.data()?.role !== "owner") {
      throw new ForbiddenException("Only the owner can manage the bucket list.");
    }
  }

  async list(ownerUid: string, status?: BucketItemStatus): Promise<BucketListItem[]> {
    await this.assertOwner(ownerUid);
    // Filter and sort in memory so no composite Firestore index is required.
    const snapshot = await this.items(ownerUid).get();
    return snapshot.docs
      .map((doc) => this.toItem(ownerUid, doc.id, doc.data()))
      .filter((item) => !status || item.status === status)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async create(ownerUid: string, input: CreateBucketListItemDto): Promise<BucketListItem> {
    await this.assertOwner(ownerUid);
    const now = new Date().toISOString();
    const data = {
      title: input.title,
      ...(input.notes ? { notes: input.notes } : {}),
      status: "open" as const,
      createdAt: now,
      updatedAt: now,
      completedAt: null,
    };
    const reference = await this.items(ownerUid).add(data);
    return this.toItem(ownerUid, reference.id, data);
  }

  async update(ownerUid: string, id: string, input: UpdateBucketListItemDto): Promise<BucketListItem> {
    await this.assertOwner(ownerUid);
    const reference = this.items(ownerUid).doc(id);
    const snapshot = await reference.get();
    if (!snapshot.exists) throw new NotFoundException("Bucket list item not found.");

    const now = new Date().toISOString();
    const patch: Record<string, unknown> = { updatedAt: now };
    if (input.title !== undefined) patch.title = input.title;
    if (input.notes !== undefined) patch.notes = input.notes;
    if (input.status !== undefined) {
      patch.status = input.status;
      patch.completedAt = input.status === "done" ? now : null;
    }

    await reference.update(patch);
    const updated = await reference.get();
    return this.toItem(ownerUid, id, updated.data() ?? {});
  }

  async remove(ownerUid: string, id: string): Promise<{ id: string; deleted: true }> {
    await this.assertOwner(ownerUid);
    const reference = this.items(ownerUid).doc(id);
    const snapshot = await reference.get();
    if (!snapshot.exists) throw new NotFoundException("Bucket list item not found.");
    await reference.delete();
    return { id, deleted: true };
  }

  /** Read-only view for a linked person. Returns accessGranted=false unless the owner allowed it. */
  async listShared(callerUid: string, ownerUid: string): Promise<SharedBucketList> {
    if (callerUid !== ownerUid) {
      const caller = await this.db.collection("users").doc(callerUid).get();
      const profile = caller.data();
      if (!caller.exists || profile?.role !== "recipient" || profile.ownerUid !== ownerUid) {
        throw new ForbiddenException("You are not linked to this owner.");
      }
      if (profile.canViewBucketList !== true) {
        return { accessGranted: false, items: [] };
      }
    }

    const snapshot = await this.items(ownerUid).get();
    const items = snapshot.docs
      .map((doc) => this.toItem(ownerUid, doc.id, doc.data()))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return { accessGranted: true, items };
  }
}
