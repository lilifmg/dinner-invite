CREATE TABLE invitations (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    question TEXT NOT NULL,
    photo_url TEXT NOT NULL,
    anniversary_date TEXT NOT NULL,
    created_at TEXT NOT NULL
);

CREATE TABLE restaurants (
    id TEXT PRIMARY KEY,
    invitation_id TEXT NOT NULL,
    name TEXT NOT NULL,
    emoji TEXT NOT NULL,
    display_order INTEGER NOT NULL,

    FOREIGN KEY (invitation_id)
        REFERENCES invitations(id)
);

CREATE TABLE responses (
    id TEXT PRIMARY KEY,
    invitation_id TEXT NOT NULL,
    accepted INTEGER NOT NULL,
    custom_suggestion TEXT,
    note TEXT,
    created_at TEXT NOT NULL,

    FOREIGN KEY (invitation_id)
        REFERENCES invitations(id)
);

CREATE TABLE response_restaurants (
    response_id TEXT NOT NULL,
    restaurant_id TEXT NOT NULL,

    PRIMARY KEY (response_id, restaurant_id),

    FOREIGN KEY (response_id)
        REFERENCES responses(id),

    FOREIGN KEY (restaurant_id)
        REFERENCES restaurants(id)
);