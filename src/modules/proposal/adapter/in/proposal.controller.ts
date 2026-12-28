import { Controller, Get, Post } from "@nestjs/common";
import { ProposalControllerInterface } from "./proposal.controller.interface.js";
import { ProposalCreatedDto } from "./dto/proposal-created.dto.js";
import { ProposalResponseDto } from "./dto/proposal-response.dto.js";
import { ProposalService } from "../../application/proposal.service.js";
import { ProposalCreatedMapper } from "./mapper/proposal-created.mapper.js";

@Controller("/proposals")
export class ProposalController implements ProposalControllerInterface {
    constructor(
        private readonly proposalService: ProposalService
    ) { }

    @Post()
    async create(): Promise<ProposalCreatedDto> {
        const proposal = await this.proposalService.create();
        // mapping
        return ProposalCreatedMapper.toDto(proposal);
    }

    @Get()
    async getAll(): Promise<ProposalResponseDto[]> {
        const proposals = await this.proposalService.getAll();
        return proposals.map(ProposalCreatedMapper.toDto);
    }
}