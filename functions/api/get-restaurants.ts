import { GetRestaurants } from "../../src/application/use-cases/get-restaurants";
import { RestaurantRepositoryD1 } from "../../src/infrastructure/d1/restaurant-repository.d1";
import type { CloudflareEnv } from "../../src/infrastructure/cloudflare/env";

type Context = {
    env: CloudflareEnv;
};

export const onRequestGet = async ({
    env,
}: Context): Promise<Response> => {

    try {

        const repository =
            new RestaurantRepositoryD1(env.DB);

        const useCase =
            new GetRestaurants(repository);

        const restaurants =
            await useCase.execute();

        return Response.json(restaurants);

    } catch (error) {

        return Response.json(
            {
                error:
                    error instanceof Error
                        ? error.message
                        : "Unknown error",
            },
            {
                status: 500,
            },
        );

    }

};