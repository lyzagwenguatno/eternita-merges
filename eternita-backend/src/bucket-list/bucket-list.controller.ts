import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "../auth/auth.guard";
import { ZodValidationPipe } from "../common/zod-validation.pipe";
import { BucketListService } from "./bucket-list.service";
import {
  createBucketListItemSchema,
  CreateBucketListItemDto,
  listBucketListQuerySchema,
  ListBucketListQuery,
  updateBucketListItemSchema,
  UpdateBucketListItemDto,
} from "./bucket-list.dto";

@Controller("bucket-list")
@UseGuards(AuthGuard)
@ApiTags("Bucket list")
@ApiBearerAuth()
export class BucketListController {
  constructor(private readonly bucketList: BucketListService) {}

  @Get()
  @ApiOperation({ summary: "List the owner's bucket list items" })
  list(
    @Req() request: any,
    @Query(new ZodValidationPipe(listBucketListQuerySchema)) query: ListBucketListQuery,
  ) {
    return this.bucketList.list(request.uid, query.status);
  }

  @Get("shared/:ownerUid")
  @ApiOperation({ summary: "Read an owner's bucket list if they shared it with you (read-only)" })
  listShared(@Req() request: any, @Param("ownerUid") ownerUid: string) {
    return this.bucketList.listShared(request.uid, ownerUid);
  }

  @Post()
  @ApiOperation({ summary: "Add a bucket list item" })
  create(
    @Req() request: any,
    @Body(new ZodValidationPipe(createBucketListItemSchema)) body: CreateBucketListItemDto,
  ) {
    return this.bucketList.create(request.uid, body);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Edit a bucket list item or mark it done/open" })
  update(
    @Req() request: any,
    @Param("id") id: string,
    @Body(new ZodValidationPipe(updateBucketListItemSchema)) body: UpdateBucketListItemDto,
  ) {
    return this.bucketList.update(request.uid, id, body);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a bucket list item" })
  remove(@Req() request: any, @Param("id") id: string) {
    return this.bucketList.remove(request.uid, id);
  }
}
