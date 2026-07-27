import type { InvitationResponse } from "../../domain/invitation-response";

import type { InvitationResponseRepository } from "../ports/invitation-response-repository";

export interface AdminOverview {
    totalResponses: number;
    acceptedResponses: number;
}

export class GetAdminOverview {
    constructor(
        private readonly responseRepository: InvitationResponseRepository,
    ) {}

    async execute(): Promise<AdminOverview> {
        const responses: InvitationResponse[] =
            await this.responseRepository.findAll();

        const acceptedResponses = responses.filter(
            (response) => response.accepted,
        ).length;

        return {
            totalResponses: responses.length,
            acceptedResponses,
        };
    }
}