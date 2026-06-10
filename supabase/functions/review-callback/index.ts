import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey, x-request-id, X-Client-Version, X-Request-ID, X-Session-Token, X-Timestamp, X-Random',
};

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: corsHeaders,
      status: 200
    });
  }

  try {
    const url = new URL(req.url);
    const sessionId = url.searchParams.get('session');
    const action = url.searchParams.get('action');

    console.log('Review callback received:', { sessionId, action });

    if (!sessionId || !action) {
      return new Response('Missing session or action', { status: 400 });
    }

    if (action !== 'approve' && action !== 'reject') {
      return new Response('Invalid action', { status: 400 });
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Update session status
    const newStatus = action === 'approve' ? 'approved' : 'rejected';
    const { error } = await supabase
      .from('review_sessions')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', sessionId);

    if (error) {
      console.error('Error updating session:', error);
      return new Response('Failed to update session', { status: 500 });
    }

    console.log(`Session ${sessionId} updated to ${newStatus}`);

    // Redirect based on action
    const baseUrl = Deno.env.get('SITE_URL') || 'https://twatwcuccjymksmvswkf.lovableproject.com';
    
    if (action === 'approve') {
      // Redirect to a simple confirmation page
      return new Response(
        `<!DOCTYPE html>
        <html>
        <head>
          <title>Approved</title>
          <style>
            body { font-family: system-ui; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: #f0f9ff; }
            .container { text-align: center; padding: 2rem; background: white; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
            h1 { color: #22c55e; margin-bottom: 0.5rem; }
            p { color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>✅ Approved</h1>
            <p>The user has been notified and redirected.</p>
          </div>
        </body>
        </html>`,
        { 
          headers: { ...corsHeaders, 'Content-Type': 'text/html' },
          status: 200 
        }
      );
    } else {
      // Redirect to test.com for rejected
      return Response.redirect('https://test.com', 302);
    }

  } catch (error) {
    console.error('Error in review-callback:', error);
    return new Response('Internal server error', { status: 500 });
  }
});