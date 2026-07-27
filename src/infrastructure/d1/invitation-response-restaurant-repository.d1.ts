import type { InvitationResponseRestaurant } from "../../domain/invitation-response-restaurant";
import type { InvitationResponseRestaurantRepository } from "../../application/ports/invitation-response-restaurant-repository";

export class InvitationResponseRestaurantRepositoryD1
    implements InvitationResponseRestaurantRepository {

    constructor(
        private readonly db: D1Database,
    ) {}

    async saveMany(
        responseRestaurants: InvitationResponseRestaurant[],
    ): Promise<void> {
        const statements = responseRestaurants.map((responseRestaurant) =>
            this.db
                .prepare(
                    `
                    INSERT INTO response_restaurants (
                        response_id,
                        restaurant_id
                    )
                    VALUES (?, ?)
                    `,
                )
                .bind(
                    responseRestaurant.responseId,
                    responseRestaurant.restaurantId,
                ),
        );

        await this.db.batch(statements);
    }
}