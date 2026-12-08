
import { createClient } from
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Replace these placeholders with your own Supabase details.
const SUPABASE_URL = "https://aulkeqtadvgiqbxtdofe.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_YOZ6BG7egIHc4PGtZFPAjw_Fxzq1TGR";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
