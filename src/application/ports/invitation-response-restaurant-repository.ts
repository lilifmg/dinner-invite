import type { InvitationResponseRestaurant } from "../../domain/invitation-response-restaurant";

export interface InvitationResponseRestaurantRepository {
    
    saveMany(
        responseRestaurants: InvitationResponseRestaurant[],
    ): Promise<void>;
}