import {Module} from "@nestjs/common";

import {AvatarsService} from "./avatars.service";
import {AvatarsController} from "./avatars.controller";
import {MinioModule} from "nestjs-minio-s3";

@Module({
    imports: [MinioModule.forFeature({bucketName: 'avatars', policy: 'public'})],
    providers: [AvatarsService],
    controllers: [AvatarsController],
})
export class AvatarsModule {}