import type { InvitationResponse } from "../../domain/invitation-response";
import type { InvitationResponseRepository } from "../../application/ports/invitation-response-repository";

type ResponseRow = {
    id: string;
    invitation_id: string;
    accepted: number;
    custom_suggestion: string | null;
    note: string |null;
    created_at: string;
};

type RestaurantRow = {
    id: string;
    name: string;
};

export class InvitationResponseRepositoryD1
    implements InvitationResponseRepository {

    constructor(
        private readonly db: D1Database,
    ) {}

    async save(response: InvitationResponse): Promise<void> {
        await this.db
            .prepare(
                `
                INSERT INTO responses (
                    id,
                    invitation_id,
                    accepted,
                    custom_suggestion,
                    note,
                    created_at
                )
                VALUES (?, ?, ?, ?, ?, ?)
                `,
            )
            .bind(
                response.id,
                response.invitationId,
                response.accepted ? 1 : 0,
                response.customSuggestion,
                response.note,
                response.createdAt.toISOString(),
            )
            .run();
    }

    async findAll(): Promise<InvitationResponse[]> {
        const result = await this.db
            .prepare(
                `
                SELECT *
                FROM responses
                ORDER BY created_at DESC
                `,
            )
            .all<ResponseRow>();

        const responses: InvitationResponse[] = [];

        for (const row of result.results) {

            const restaurants =
                await this.getRestaurantsForResponse(row.id);

            responses.push({
                id: row.id,
                invitationId: row.invitation_id,
                accepted: Boolean(row.accepted),
                customSuggestion: row.custom_suggestion,
                note: row.note,
                createdAt: new Date(row.created_at),
                restaurants,
            });
        }

        return responses;
    }

    async findByInvitation(
        invitationId: string,
    ): Promise<InvitationResponse[]> {

        const result = await this.db
            .prepare(
                `
                SELECT *
                FROM responses
                WHERE invitation_id = ?
                ORDER BY created_at DESC
                `,
            )
            .bind(invitationId)
            .all<ResponseRow>();

        const responses: InvitationResponse[] = [];

        for (const row of result.results) {

            const restaurants =
                await this.getRestaurantsForResponse(row.id);

            responses.push({
                id: row.id,
                invitationId: row.invitation_id,
                accepted: Boolean(row.accepted),
                customSuggestion: row.custom_suggestion,
                note: row.note,
                createdAt: new Date(row.created_at),
                restaurants,
            });
        }

        return responses;
    }

    private async getRestaurantsForResponse(
        responseId: string,
    ): Promise<{ id: string; name: string }[]> {

        const result = await this.db
            .prepare(
                `
                SELECT
                    restaurants.id,
                    restaurants.name
                FROM response_restaurants
                INNER JOIN restaurants
                    ON restaurants.id = response_restaurants.restaurant_id
                WHERE response_restaurants.response_id = ?
                ORDER BY restaurants.display_order
                `,
            )
            .bind(responseId)
            .all<RestaurantRow>();

        return result.results.map((restaurant) => ({
            id: restaurant.id,
            name: restaurant.name,
        }));
    }
}