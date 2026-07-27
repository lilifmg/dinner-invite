import type { Invitation } from "../../domain/invitation";
import type { InvitationRepository } from "../../application/ports/invitation-repository";

export class InvitationRepositoryD1 implements InvitationRepository {
    constructor(
        private readonly db: D1Database,
    ) {}

    async getBySlug(slug: string): Promise<Invitation | null> {
        const invitation = await this.db
            .prepare(
                `
                SELECT *
                FROM invitations
                WHERE slug = ?
                `,
            )
            .bind(slug)
            .first<{
                id: string;
                slug: string;
                title: string;
                question: string;
                photo_url: string;
                anniversary_date: string;
                created_at: string;
            }>();

        if (!invitation) {
            return null;
        }

        return {
            id: invitation.id,
            slug: invitation.slug,
            title: invitation.title,
            question: invitation.question,
            photoUrl: invitation.photo_url,
            anniversaryDate: new Date(invitation.anniversary_date),
            createdAt: new Date(invitation.created_at),
        };
    }

    async create(invitation: Invitation): Promise<void> {
        await this.db
            .prepare(
                `
                INSERT INTO invitations (
                    id,
                    slug,
                    title,
                    question,
                    photo_url,
                    anniversary_date,
                    created_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?)
                `,
            )
            .bind(
                invitation.id,
                invitation.slug,
                invitation.title,
                invitation.question,
                invitation.photoUrl,
                invitation.anniversaryDate.toISOString(),
                invitation.createdAt.toISOString(),
            )
            .run();
    }

    async update(invitation: Invitation): Promise<void> {
        await this.db
            .prepare(
                `
                UPDATE invitations
                SET
                    slug = ?,
                    title = ?,
                    question = ?,
                    photo_url = ?,
                    anniversary_date = ?
                WHERE id = ?
                `,
            )
            .bind(
                invitation.slug,
                invitation.title,
                invitation.question,
                invitation.photoUrl,
                invitation.anniversaryDate.toISOString(),
                invitation.id,
            )
            .run();
    }
}