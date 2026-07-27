import type { AdminAuth } from "../../application/ports/admin-auth";
import type { CloudflareEnv } from "./env";

export class CloudflareAdminAuth implements AdminAuth {
    constructor(
        private readonly env: CloudflareEnv,
    ) {}

    async isAuthorized(adminToken: string): Promise<boolean> {
        return adminToken === this.env.ADMIN_TOKEN;
    }
}