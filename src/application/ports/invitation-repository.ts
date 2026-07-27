import type { Invitation } from "../../domain/invitation";

export interface InvitationRepository {
    getBySlug(slug: string): Promise<Invitation | null>;
    create (invitation: Invitation): Promise<void>;
    update (invitation: Invitation): Promise<void>;
}