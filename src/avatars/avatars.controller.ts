import {Controller, Post, UploadedFile, UseInterceptors} from "@nestjs/common";
import type {Express} from 'express';

import {AvatarsService} from "./avatars.service";
import {FileInterceptor} from "@nestjs/platform-express";

@Controller('avatars')
export class AvatarsController {
    constructor(private readonly avatarsService: AvatarsService) {}

    @Post()
    @UseInterceptors(FileInterceptor('avatar'))
    uploadAvatar(@UploadedFile() file: Express.Multer.File) {
        return this.avatarsService.uploadAvatar(file);
    }
}