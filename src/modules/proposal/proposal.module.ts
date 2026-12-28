import { Module } from "@nestjs/common";
import { ProposalController } from "./adapter/in/proposal.controller.js";
import { ProposalService } from "./application/proposal.service.js";

@Module({
    providers: [ProposalService],
    controllers: [ProposalController]
})
export class ProposalModule {}