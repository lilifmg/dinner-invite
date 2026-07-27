import { ListInvitationResponses } from "../../src/application/use-cases/list-invitation-responses";

import { InvitationResponseRepositoryD1 } from "../../src/infrastructure/d1/invitation-response-repository.d1";

import { CloudflareAdminAuth } from "../../src/infrastructure/cloudflare/auth";
import type { CloudflareEnv } from "../../src/infrastructure/cloudflare/env";

type Context = {
    request: Request;
    env: CloudflareEnv;
};


export const onRequestGet = async ({
    request,
    env,
}: Context): Promise<Response> => {

    const token =
        new URL(request.url)
            .searchParams
            .get("token") ?? "";

    const auth =
        new CloudflareAdminAuth(env);

    const authorized =
        await auth.isAuthorized(token);

    if (!authorized) {

        return Response.json(
            {
                error: "Unauthorized",
            },
            {
                status: 401,
            },
        );
    }

    const repository =
        new InvitationResponseRepositoryD1(env.DB);

    const useCase =
        new ListInvitationResponses(repository);

    const responses =
        await useCase.execute();

    return Response.json(responses);
};