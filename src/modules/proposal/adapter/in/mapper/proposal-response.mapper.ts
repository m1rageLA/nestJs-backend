import { Proposal } from "../../../domain/proposal.entity.js";
import { ProposalResponseDto } from "../dto/proposal-response.dto.js";

export class ProposalResponseMapper {
    static toDto(proposal: Proposal): ProposalResponseDto {
        return {
            id: proposal.id,
            title: proposal.getTitle(),
            body: proposal.getBody()
        }
    }
}