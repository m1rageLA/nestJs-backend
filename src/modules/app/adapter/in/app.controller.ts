import { Controller, Get } from '@nestjs/common';
import { AppService } from '../../application/app.service.js';
import { HttpCode } from '@nestjs/common';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get("/health")
  @HttpCode(201)
  getHello(): string {
    return this.appService.getHello();
  }
}
