import type { InvitationResponse } from "../../src/domain/invitation-response";

import { SubmitRestaurantChoice } from "../../src/application/use-cases/submit-restaurant-choice";

import { InvitationResponseRepositoryD1 } from "../../src/infrastructure/d1/invitation-response-repository.d1";
import { InvitationResponseRestaurantRepositoryD1 } from "../../src/infrastructure/d1/invitation-response-restaurant-repository.d1";
import type { CloudflareEnv } from "../../src/infrastructure/cloudflare/env";

type Context = {
    request: Request;
    env: CloudflareEnv;
};

type SubmitResponseRequest = {
    invitationId: string;
    accepted: boolean;
    restaurantIds: string[];
    customSuggestion: string | null;
    note: string | null;
};

export const onRequestPost = async ({
    request,
    env,
}: Context): Promise<Response> => {

    const body = (await request.json()) as SubmitResponseRequest;

    const response: InvitationResponse = {
        id: crypto.randomUUID(),
        invitationId: body.invitationId,
        accepted: body.accepted,
        customSuggestion: body.customSuggestion,
        note: body.note,
        createdAt: new Date(),
        restaurants: [],
    };

    const responseRepository =
        new InvitationResponseRepositoryD1(env.DB);

    const responseRestaurantRepository =
        new InvitationResponseRestaurantRepositoryD1(env.DB);

    const useCase =
        new SubmitRestaurantChoice(
            responseRepository,
            responseRestaurantRepository,
        );

    await useCase.execute(
        response,
        body.restaurantIds,
    );

    return Response.json({
        success: true,
    });
};