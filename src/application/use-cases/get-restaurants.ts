import type { RestaurantRepository } from "../ports/restaurant-repository";
import type { Restaurant } from "../../domain/restaurant";

export class GetRestaurants {
    constructor(
        private readonly restaurantRepository: RestaurantRepository
    ) {}

    async execute(): Promise<Restaurant[]> {
        return this.restaurantRepository.findAll();
    }
}