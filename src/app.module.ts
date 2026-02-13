import { Module } from '@nestjs/common';
import {MinioModule} from "nestjs-minio-s3";
import {ConfigModule, ConfigService} from "@nestjs/config";

import { AppController } from './app.controller';
import { AppService } from './app.service';
import {AvatarsModule} from "./avatars/avatars.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MinioModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        host: configService.get('MINIO_HOST')!,
        port: +configService.get('MINIO_PORT')!,
        useSSL: configService.get('MINIO_SSL') === 'true',
        accessKey: configService.get('MINIO_USER')!,
        secretKey: configService.get('MINIO_PASSWORD')!,
        region: configService.get('MINIO_REGION') || 'us-east-1',
      }),
    }),
      AvatarsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}