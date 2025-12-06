/**
 * Supabase Client Configuration
 * 
 * This file creates and exports a Supabase client instance that can be
 * used throughout the application for database operations and authentication.
 * 
 * The client uses environment variables for security - never commit actual
 * credentials to version control!
 */

import { createClient } from '@supabase/supabase-js'

// Get Supabase credentials from environment variables
// VITE_ prefix is required for Vite to expose these to the browser
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Validate that environment variables are set
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. ' +
    'Please check that VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set in your .env file.'
  )
}

// Create and export the Supabase client
// This client handles authentication, database queries, and real-time subscriptions
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
