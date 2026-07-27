export interface AdminAuth {
    isAuthorized(adminToken: string): Promise<boolean>;
}