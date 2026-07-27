export interface CloudflareEnv {
    DB: D1Database;
    ADMIN_TOKEN: string;
}

export function getAdminToken(env: CloudflareEnv): string {
    return env.ADMIN_TOKEN;
}