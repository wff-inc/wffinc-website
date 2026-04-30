import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import nodemailer from "npm:nodemailer@6.9.7";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Allowed origins for CORS
const ALLOWED_ORIGINS = [
  "https://wffinc.co.jp",
  "https://id-preview--63e3ca77-48cc-4638-b577-35f3adad8851.lovable.app",
];

// Rate limit configuration
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_HOURS = 1;

function getCorsHeaders(origin: string | null): Record<string, string> {
  const allowedOrigin = origin && ALLOWED_ORIGINS.some(o => origin.startsWith(o.replace(/\/$/, '')))
    ? origin
    : ALLOWED_ORIGINS[0];

  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
}

// HTML escape function to prevent XSS
function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Input validation
function validateInput(data: any): { valid: boolean; error?: string } {
  if (!data.name || typeof data.name !== 'string') {
    return { valid: false, error: "お名前は必須です" };
  }
  if (!data.email || typeof data.email !== 'string') {
    return { valid: false, error: "メールアドレスは必須です" };
  }
  if (!data.message || typeof data.message !== 'string') {
    return { valid: false, error: "お問い合わせ内容は必須です" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return { valid: false, error: "有効なメールアドレスを入力してください" };
  }

  return { valid: true };
}

interface ContactRequest {
  company?: string;
  name: string;
  email: string;
  message: string;
  website?: string;
}

async function sendEmailSMTP(data: ContactRequest) {
  const smtpUser = Deno.env.get("SMTP_USER");
  const smtpPass = Deno.env.get("SMTP_PASS");

  if (!smtpUser || !smtpPass) {
    throw new Error("Missing SMTP configuration");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.mail.us-east-1.awsapps.com",
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const recipientEmail = "info@wffinc.co.jp";

  const htmlContent = `
    <h2>ウェブサイトからのお問い合わせ</h2>
    <p><strong>会社名:</strong> ${escapeHtml(data.company || "なし")}</p>
    <p><strong>お名前:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>メール:</strong> ${escapeHtml(data.email)}</p>
    <hr/>
    <p>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>
  `;

  return await transporter.sendMail({
    from: `"WFF Contact" <${smtpUser}>`,
    to: recipientEmail,
    replyTo: data.email,
    subject: `【お問い合わせ】${data.name}様より`,
    html: htmlContent,
  });
}

const handler = async (req: Request): Promise<Response> => {
  const origin = req.headers.get("origin");
  const corsHeaders = getCorsHeaders(origin);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ success: false, error: "Method not allowed" }),
      { status: 405, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }

  if (!origin || !ALLOWED_ORIGINS.some(o => origin.startsWith(o.replace(/\/$/, '')))) {
    return new Response(
      JSON.stringify({ success: false, error: "Unauthorized origin" }),
      { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Missing Supabase configuration");
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const ipAddress =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("cf-connecting-ip") ||
      "unknown";

    const oneHourAgo = new Date(
      Date.now() - RATE_LIMIT_WINDOW_HOURS * 60 * 60 * 1000
    ).toISOString();

    const { count } = await supabase
      .from("contact_rate_limits")
      .select("*", { count: "exact", head: true })
      .eq("ip_address", ipAddress)
      .gte("created_at", oneHourAgo);

    if (count && count >= RATE_LIMIT_MAX_REQUESTS) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "送信回数の上限に達しました。しばらく経ってから再度お試しください。",
        }),
        { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const body: ContactRequest = await req.json();
    const validation = validateInput(body);

    if (!validation.valid) {
      return new Response(
        JSON.stringify({ success: false, error: validation.error }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    await sendEmailSMTP(body);

    await supabase
      .from("contact_rate_limits")
      .insert({ ip_address: ipAddress });

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );

  } catch (error: any) {
    console.error("SMTP send error:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: "メッセージの送信に失敗しました。",
      }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);

