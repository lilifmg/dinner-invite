import type { InvitationResponse } from "../../domain/invitation-response";

import type { InvitationResponseRepository } from "../ports/invitation-response-repository";

export class ListInvitationResponses {
    constructor(
        private readonly responseRepository: InvitationResponseRepository,
    ) {}

    async execute(): Promise<InvitationResponse[]> {
        return await this.responseRepository.findAll();
    }
}