import { Proposal } from "../../../domain/proposal.entity.js";
import { ProposalCreatedDto } from "../dto/proposal-created.dto.js";

export class ProposalCreatedMapper {
    static toDto(proposal: Proposal): ProposalCreatedDto {
        return {
            id: proposal.id,
            title: proposal.getTitle(),
            body: proposal.getBody()    
        }
    }
}