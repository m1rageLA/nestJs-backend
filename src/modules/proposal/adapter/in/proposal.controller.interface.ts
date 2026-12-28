import { ProposalCreatedDto } from "./dto/proposal-created.dto.js";
import { ProposalResponseDto } from "./dto/proposal-response.dto.js";

export interface ProposalControllerInterface {
    create(): Promise<ProposalCreatedDto>;
    getAll(): Promise<ProposalResponseDto[]>;
}