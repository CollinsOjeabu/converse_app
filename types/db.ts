export type Companion = {
    id: string;
    user_id: string;
    name: string;
    description: string | null;
    voice_id: string;
    system_prompt: string;
    created_at: string;
};

export type Session = {
    id: string;
    user_id: string;
    companion_id: string;
    duration_seconds: number;
    started_at: string;
    ended_at: string | null;
};

export type Message = {
    id: string;
    session_id: string;
    role: 'user' | 'assistant' | 'system';
    content: string;
    created_at: string;
};
