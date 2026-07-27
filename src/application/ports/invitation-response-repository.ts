import type { InvitationResponse } from "../../domain/invitation-response";

export interface InvitationResponseRepository {
    save(response: InvitationResponse): Promise<void>;
    findAll(): Promise<InvitationResponse[]>;
    findByInvitation(invitationId: string): Promise<InvitationResponse[]>;
}