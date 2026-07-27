import type { Invitation } from "../../domain/invitation";
import type { InvitationRepository } from "../ports/invitation-repository";

export class GetInvitation {
    constructor(
        private readonly invitationRepository: InvitationRepository
    ) {}

    async execute(slug: string): Promise<Invitation> {
        const invitation = await this.invitationRepository.getBySlug(slug);

        if (!invitation) {
            throw new Error("Convite não encontrado.");
        }

        return invitation;
    }
}