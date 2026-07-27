import type { Restaurant } from "../../domain/restaurant";

export interface RestaurantRepository {
    findAll(): Promise<Restaurant[]>;
}