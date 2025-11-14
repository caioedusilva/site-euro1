import { createClient } from "@/lib/supabase/server";
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const supabase = await createClient();
    
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      console.error('[v0] Logout error:', error);
      // Still redirect even if signOut fails
    }

    // This avoids throwing errors in route handlers
    return NextResponse.redirect(new URL('/', process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'), {
      status: 302,
    });
  } catch (error) {
    console.error('[v0] Logout route error:', error);
    
    return NextResponse.redirect(new URL('/', process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'), {
      status: 302,
    });
  }
}
