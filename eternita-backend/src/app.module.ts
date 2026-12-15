import { Module } from "@nestjs/common";
import { HealthController } from "./health/health.controller";
import { AccountController } from "./account/account.controller";
import { AuthModule } from "./auth/auth.module";
import { PeopleController } from "./people/people.controller";
import { DiaryModule } from "./diary/diary.module";
import { PolicyModule } from "./policy/policy.module";
import { AiModule } from "./ai/ai.module";
import { LegacyModule } from "./legacy/legacy.module";
<<<<<<< HEAD
import { BucketListModule } from "./bucket-list/bucket-list.module";


@Module({
  imports: [AuthModule, DiaryModule, PolicyModule, AiModule, LegacyModule, BucketListModule],
=======


@Module({
  imports: [AuthModule, DiaryModule, PolicyModule, AiModule, LegacyModule],
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247
  controllers: [HealthController, AccountController, PeopleController],
})
export class AppModule {}
