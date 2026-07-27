import type { Restaurant } from "@/domain/restaurant";
import type { RestaurantRepository } from "@/application/ports/restaurant-repository";

export class RestaurantRepositoryD1 implements RestaurantRepository {
    constructor(
        private readonly db: D1Database,
    ) {}

    async findAll(): Promise<Restaurant[]> {
        const restaurants = await this.db
            .prepare(
                `
                SELECT *
                FROM restaurants
                ORDER BY display_order ASC
                `,
            )
            .all<{
                id: string; 
                invitation_id: string;
                name: string;
                emoji: string;
                display_order: number;
            }>();

        if (!restaurants.results.length) {
            return [];
        }

        return restaurants.results.map((r) => ({
            id: r.id,
            invitationId: r.invitation_id,
            name: r.name,
            emoji: r.emoji,
            displayOrder: r.display_order,
        }));
    }
}