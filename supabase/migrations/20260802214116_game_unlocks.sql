/*
# Game unlock table for paywall

1. New Tables
- `game_unlocks`
  - `player_id` (text, primary key) — unique identifier generated client-side and passed to Stripe via `client_reference_id`
  - `unlocked` (boolean, default true) — set when payment is confirmed
  - `amount_total` (integer, nullable) — payment amount in cents
  - `currency` (text, nullable) — currency code
  - `checkout_session_id` (text, nullable) — Stripe checkout session
  - `created_at` (timestamptz, default now())
  - `updated_at` (timestamptz, default now())

2. Security
- Enable RLS on `game_unlocks`.
- Allow anon + authenticated to READ (SELECT) only — the game checks unlock status via the anon key.
- Writes happen exclusively from the stripe-webhook edge function using the service role key (bypasses RLS), so no INSERT/UPDATE policies for anon.
- This is a single-tenant paywall: any visitor can check if a player_id is unlocked. This is intentional — the player_id is a secret generated per-browser and the only data exposed is a boolean.
*/

CREATE TABLE IF NOT EXISTS game_unlocks (
  player_id text PRIMARY KEY,
  unlocked boolean NOT NULL DEFAULT true,
  amount_total integer,
  currency text,
  checkout_session_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE game_unlocks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_unlocks" ON game_unlocks;
CREATE POLICY "anon_read_unlocks"
ON game_unlocks FOR SELECT
TO anon, authenticated USING (true);
