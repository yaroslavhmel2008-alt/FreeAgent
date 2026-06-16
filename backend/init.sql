-- 1. НЕЗАЛЕЖНІ ТАБЛИЦІ (Створюються першими)

-- Table: public.users
CREATE TABLE IF NOT EXISTS public.users
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    name character varying(100) COLLATE pg_catalog."default" NOT NULL,
    lastname character varying(100) COLLATE pg_catalog."default",
    email character varying(255) COLLATE pg_catalog."default",
    phone_number character varying(20) COLLATE pg_catalog."default",
    password character varying(255) COLLATE pg_catalog."default" NOT NULL,
    "position" character varying(5) COLLATE pg_catalog."default",
    rating numeric(3,1) DEFAULT 5.0,
    level character varying(20) COLLATE pg_catalog."default" DEFAULT 'beginner'::character varying,
    min_rating numeric(3,1) DEFAULT 3.0,
    balance numeric(10,2) DEFAULT 0.00,
    bank_account character varying(255) COLLATE pg_catalog."default",
    coins numeric(10,2) DEFAULT 0,
    role character varying(20) COLLATE pg_catalog."default" DEFAULT 'user'::character varying,
    CONSTRAINT users_pkey PRIMARY KEY (id),
    CONSTRAINT users_email_key UNIQUE (email)
    )
    TABLESPACE pg_default;



-- Table: public.pitches
CREATE TABLE IF NOT EXISTS public.pitches
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    name character varying(150) COLLATE pg_catalog."default" NOT NULL,
    address character varying(255) COLLATE pg_catalog."default" NOT NULL,
    price numeric(10,2) NOT NULL DEFAULT 0.00,
    rating numeric(3,1),
    latitude numeric(10,8),
    longitude numeric(11,8),
    CONSTRAINT pitches_pkey PRIMARY KEY (id)
    )
    TABLESPACE pg_default;



-- Table: public.quests
CREATE TABLE IF NOT EXISTS public.quests
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    title character varying(255) COLLATE pg_catalog."default" NOT NULL,
    description text COLLATE pg_catalog."default" NOT NULL,
    video_url character varying(500) COLLATE pg_catalog."default",
    min_level character varying(20) COLLATE pg_catalog."default" NOT NULL,
    max_level character varying(20) COLLATE pg_catalog."default" NOT NULL,
    rating_reward numeric(3,1) NOT NULL,
    created_at timestamp without time zone DEFAULT now(),
    required_quest_id uuid,
    CONSTRAINT quests_pkey PRIMARY KEY (id),
    CONSTRAINT fk_quests_required_quest FOREIGN KEY (required_quest_id)
    REFERENCES public.quests (id) MATCH SIMPLE
                         ON UPDATE NO ACTION
                         ON DELETE SET NULL
    )
    TABLESPACE pg_default;



-- Table: public.store_items
CREATE TABLE IF NOT EXISTS public.store_items
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    name character varying(255) COLLATE pg_catalog."default" NOT NULL,
    description text COLLATE pg_catalog."default",
    price_coins numeric(10,2) NOT NULL,
    item_type character varying(50) COLLATE pg_catalog."default" DEFAULT 'STANDARD'::character varying,
    image_url text COLLATE pg_catalog."default",
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT store_items_pkey PRIMARY KEY (id)
    )
    TABLESPACE pg_default;



-- 2. ЗАЛЕЖНІ ТАБЛИЦІ 1-ГО РІВНЯ

-- Table: public.matches
CREATE TABLE IF NOT EXISTS public.matches
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    date timestamp without time zone NOT NULL,
    max_players integer NOT NULL,
    price_per_player numeric(10,2) NOT NULL,
    pitch_id uuid,
    created_by uuid,
    status character varying(20) COLLATE pg_catalog."default" DEFAULT 'open'::character varying,
    min_rating numeric(3,1) DEFAULT 0.0,
    duration integer DEFAULT 90,
    CONSTRAINT matches_pkey PRIMARY KEY (id),
    CONSTRAINT matches_created_by_fkey FOREIGN KEY (created_by)
    REFERENCES public.users (id) MATCH SIMPLE
                   ON UPDATE NO ACTION
                   ON DELETE SET NULL,
    CONSTRAINT matches_pitch_id_fkey FOREIGN KEY (pitch_id)
    REFERENCES public.pitches (id) MATCH SIMPLE
                   ON UPDATE NO ACTION
                   ON DELETE CASCADE
    )
    TABLESPACE pg_default;



-- Table: public.notifications
CREATE TABLE IF NOT EXISTS public.notifications
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    user_id uuid,
    message text COLLATE pg_catalog."default" NOT NULL,
    is_read boolean DEFAULT false,
    created_at timestamp without time zone DEFAULT now(),
    CONSTRAINT notifications_pkey PRIMARY KEY (id),
    CONSTRAINT notifications_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES public.users (id) MATCH SIMPLE
                         ON UPDATE NO ACTION
                         ON DELETE CASCADE
    )
    TABLESPACE pg_default;



-- Table: public.quest_submissions
CREATE TABLE IF NOT EXISTS public.quest_submissions
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    quest_id uuid,
    user_id uuid,
    video_url character varying(500) COLLATE pg_catalog."default" NOT NULL,
    status character varying(20) COLLATE pg_catalog."default" DEFAULT 'pending'::character varying,
    feedback text COLLATE pg_catalog."default",
    reviewed_by uuid,
    reviewed_at timestamp without time zone,
    created_at timestamp without time zone DEFAULT now(),
    CONSTRAINT quest_submissions_pkey PRIMARY KEY (id),
    CONSTRAINT quest_submissions_quest_id_fkey FOREIGN KEY (quest_id)
    REFERENCES public.quests (id) MATCH SIMPLE
                          ON UPDATE NO ACTION
                          ON DELETE CASCADE,
    CONSTRAINT quest_submissions_reviewed_by_fkey FOREIGN KEY (reviewed_by)
    REFERENCES public.users (id) MATCH SIMPLE
                          ON UPDATE NO ACTION
                          ON DELETE SET NULL,
    CONSTRAINT quest_submissions_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES public.users (id) MATCH SIMPLE
                          ON UPDATE NO ACTION
                          ON DELETE CASCADE
    )
    TABLESPACE pg_default;



-- Table: public.refresh_tokens
CREATE TABLE IF NOT EXISTS public.refresh_tokens
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    user_id uuid,
    token character varying(500) COLLATE pg_catalog."default" NOT NULL,
    expires_at timestamp without time zone NOT NULL,
    created_at timestamp without time zone DEFAULT now(),
    CONSTRAINT refresh_tokens_pkey PRIMARY KEY (id),
    CONSTRAINT refresh_tokens_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES public.users (id) MATCH SIMPLE
                         ON UPDATE NO ACTION
                         ON DELETE CASCADE
    )
    TABLESPACE pg_default;



-- Table: public.user_inventory
CREATE TABLE IF NOT EXISTS public.user_inventory
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    user_id uuid,
    item_id uuid,
    purchased_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT user_inventory_pkey PRIMARY KEY (id),
    CONSTRAINT user_inventory_item_id_fkey FOREIGN KEY (item_id)
    REFERENCES public.store_items (id) MATCH SIMPLE
                           ON UPDATE NO ACTION
                           ON DELETE CASCADE,
    CONSTRAINT user_inventory_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES public.users (id) MATCH SIMPLE
                           ON UPDATE NO ACTION
                           ON DELETE CASCADE
    )
    TABLESPACE pg_default;



-- 3. ЗАЛЕЖНІ ТАБЛИЦІ 2-ГО РІВНЯ

-- Table: public.matches_players
CREATE TABLE IF NOT EXISTS public.matches_players
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    match_id uuid,
    player_id uuid,
    position_at_match character varying(5) COLLATE pg_catalog."default",
    status character varying(20) COLLATE pg_catalog."default" DEFAULT 'pending'::character varying,
    team character varying(10) COLLATE pg_catalog."default",
    is_paid boolean DEFAULT false,
    created_at timestamp without time zone DEFAULT now(),
    CONSTRAINT matches_players_pkey PRIMARY KEY (id),
    CONSTRAINT matches_players_match_id_player_id_key UNIQUE (match_id, player_id),
    CONSTRAINT matches_players_match_id_fkey FOREIGN KEY (match_id)
    REFERENCES public.matches (id) MATCH SIMPLE
                         ON UPDATE NO ACTION
                         ON DELETE CASCADE,
    CONSTRAINT matches_players_player_id_fkey FOREIGN KEY (player_id)
    REFERENCES public.users (id) MATCH SIMPLE
                         ON UPDATE NO ACTION
                         ON DELETE CASCADE
    )
    TABLESPACE pg_default;



-- 4. ЗАЛЕЖНІ ТАБЛИЦІ 3-ГО РІВНЯ (Залежать від matches_players)

-- Table: public.payments
CREATE TABLE IF NOT EXISTS public.payments
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    ticket_id uuid,
    amount numeric(10,2) NOT NULL,
    status character varying(20) COLLATE pg_catalog."default" DEFAULT 'pending'::character varying,
    created_at timestamp without time zone DEFAULT now(),
    CONSTRAINT payments_pkey PRIMARY KEY (id),
    CONSTRAINT payments_ticket_id_fkey FOREIGN KEY (ticket_id)
    REFERENCES public.matches_players (id) MATCH SIMPLE
                         ON UPDATE NO ACTION
                         ON DELETE CASCADE
    )
    TABLESPACE pg_default;



-- Table: public.reviews
CREATE TABLE IF NOT EXISTS public.reviews
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    ticket_id uuid,
    rating integer NOT NULL,
    comment text COLLATE pg_catalog."default",
    created_at timestamp without time zone DEFAULT now(),
    CONSTRAINT reviews_pkey PRIMARY KEY (id),
    CONSTRAINT reviews_ticket_id_fkey FOREIGN KEY (ticket_id)
    REFERENCES public.matches_players (id) MATCH SIMPLE
                         ON UPDATE NO ACTION
                         ON DELETE CASCADE,
    CONSTRAINT reviews_rating_check CHECK (rating >= 1 AND rating <= 5)
    )
    TABLESPACE pg_default;
