import { Module } from '@nestjs/common';
import { Controller, Get } from '@nestjs/common';
import { ProposalModule } from '../proposal/proposal.module.js';

@Controller()
export class AppController {
    @Get(["/health", ""])
    getHealth() {
        return "Health check passed";
    }
}

@Module({
  imports: [ProposalModule],
  controllers: [AppController],
})
export class AppModule {}
