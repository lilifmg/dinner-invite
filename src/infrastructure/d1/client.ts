export interface D1Context {
  d1: D1Database;
}

export function getDatabase(context: D1Context): D1Database {
    return context.d1;
}