import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://olzkwgccdxxshtlkmjuk.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9semt3Z2NjZHh4c2h0bGttanVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0NDA5NDIsImV4cCI6MjA5MjAxNjk0Mn0.AzVFAS4CRNXuxEsNb5WpGEXwTXtPVRHAI_dHGiv_8wc";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);