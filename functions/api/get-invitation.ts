import { GetInvitation } from "../../src/application/use-cases/get-invitation";
import { InvitationRepositoryD1 } from "../../src/infrastructure/d1/invitation-repository.d1";
import type { CloudflareEnv } from "../../src/infrastructure/cloudflare/env";

type Context = {
    request: Request;
    env: CloudflareEnv;
};

export const onRequestGet = async ({
    request,
    env,
}: Context): Promise<Response> => {

    const url = new URL(request.url);

    const slug = url.searchParams.get("slug");

    if (!slug) {
        return Response.json(
            { error: "Missing slug." },
            { status: 400 },
        );
    }

    try {

        const repository =
            new InvitationRepositoryD1(env.DB);

        const useCase =
            new GetInvitation(repository);

        const invitation =
            await useCase.execute(slug);

        return Response.json(invitation);

    } catch (error) {

        return Response.json(
            {
                error:
                    error instanceof Error
                        ? error.message
                        : "Unknown error",
            },
            {
                status: 404,
            },
        );
    }
};