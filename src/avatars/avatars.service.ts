import {Injectable} from "@nestjs/common";
import {InjectBucket} from "nestjs-minio-s3/dist/decorators/inject-bucket.decorator";
import {MinioService} from "nestjs-minio-s3";

@Injectable()
export class AvatarsService {
    constructor(@InjectBucket() private readonly bucketName: string,
                private readonly minioService: MinioService) {
    }

    async uploadAvatar(file: Express.Multer.File) {
        const key = `${Date.now()}.${file.originalname.split('.').pop()}`;

        return this.minioService.upload(
            this.bucketName,
            key,
            file.buffer,
            file.mimetype,
        );
    }
}