import type { InvitationResponse } from "../../domain/invitation-response";
import type { InvitationResponseRestaurant } from "../../domain/invitation-response-restaurant";

import type { InvitationResponseRepository } from "../ports/invitation-response-repository";
import type { InvitationResponseRestaurantRepository } from "../ports/invitation-response-restaurant-repository";

export class SubmitRestaurantChoice {
    constructor(
        private readonly responseRepository: InvitationResponseRepository,
        private readonly responseRestaurantRepository: InvitationResponseRestaurantRepository,
    ) {}

    async execute(
        response: InvitationResponse,
        restaurantIds: string[],
    ): Promise<void> {
        if (
            restaurantIds.length === 0 &&
            (!response.customSuggestion || response.customSuggestion.trim() === "")) 
        {
            throw new Error("Escolhe um restaurante por favor :(.");
        }
        
        await this.responseRepository.save(response);

        const responseRestaurants: InvitationResponseRestaurant[] =
            restaurantIds.map((restaurantId) => ({
                responseId: response.id,
                restaurantId,
            }));

        await this.responseRestaurantRepository.saveMany(
            responseRestaurants,
        );
    }
}