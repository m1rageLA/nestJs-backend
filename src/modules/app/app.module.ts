import { Module } from '@nestjs/common';
import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
    @Get(["/health", ""])
    getHealth() {
        return "Health check passed";
    }
}

@Module({
  imports: [],
  controllers: [AppController],
})
export class AppModule {}
