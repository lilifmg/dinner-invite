export interface InvitationResponse {
    id: string;
    invitationId: string;
    accepted: boolean;
    customSuggestion: string | null;
    note: string | null;
    createdAt: Date;
    restaurants: { id: string; name: string }[];
}