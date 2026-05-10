import { createClient } from '@supabase/supabase-js';

export type ProjectRow = {
  id: string;
  created_at: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  year: string;
  live_url: string;
  source_url: string;
  color: string;
  accent_color: string;
}

export type MessageRow = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  message: string;
}

// Strukturnya harus sangat flat agar Supabase v2 mudah mengenalinya
export type Database = {
  public: {
    Tables: {
      projects: {
        Row: ProjectRow;
        Insert: Omit<ProjectRow, 'id' | 'created_at'>;
        Update: Partial<Omit<ProjectRow, 'id' | 'created_at'>>;
      };
      messages: {
        Row: MessageRow;
        Insert: Omit<MessageRow, 'id' | 'created_at'>;
        Update: Partial<Omit<MessageRow, 'id' | 'created_at'>>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase Environment Variables');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
