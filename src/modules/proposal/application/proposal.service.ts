import { Injectable } from "@nestjs/common";
import { ProposalServiceInterface } from "./proposal.service.interface.js";
import { Proposal } from "../domain/proposal.entity.js";

@Injectable() 
export class ProposalService implements ProposalServiceInterface {
    create(): Promise<Proposal> {
        throw new Error("Method not implemented.");
    }
    getAll(): Promise<Proposal[]> {
        throw new Error("Method not implemented.");
    }
    
}