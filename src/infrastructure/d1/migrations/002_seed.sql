INSERT INTO invitations (
    id,
    slug,
    title,
    question,
    photo_url,
    anniversary_date,
    created_at
)
VALUES (
    'invite-1',
    '2-years',
    '2 anos ❤️',
    'Hi my love, I was wondering could I perhaps take you out for dinner on August 17th 20:00?',
    '/images/main-pic.jpg',
    '2026-08-17',
    datetime('now')
);

INSERT INTO restaurants (
    id,
    invitation_id,
    name,
    emoji,
    display_order
)
VALUES
(
    'restaurant-1',
    'invite-1',
    'Shifu',
    '🍜',
    1
),
(
    'restaurant-2',
    'invite-1',
    'Guará',
    '🍲',
    2
),
(
    'restaurant-3',
    'invite-1',
    'Ori Gin',
    '🍚',
    3
),
(
    'restaurant-4',
    'invite-1',
    'Francesinhas da Baixa',
    '🥪',
    4
),
(
    'restaurant-5',
    'invite-1',
    'Spacca Napolistanbul',
    '🍝',
    5
),
(
    'restaurant-6',
    'invite-1',
    'Subenshi',
    '🍣',
    6
);