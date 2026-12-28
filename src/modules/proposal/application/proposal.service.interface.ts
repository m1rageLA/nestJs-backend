import { Proposal } from "../domain/proposal.entity.js";

export interface ProposalServiceInterface {
    create(): Promise<Proposal>;
    getAll(): Promise<Proposal[]>;
}