import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CREATE-CHECKOUT] ${step}${detailsStr}`);
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");
    logStep("Stripe key verified");

    // Create Supabase client using service role for database operations
    const supabaseService = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    const authHeader = req.headers.get("Authorization");
    let user = null;

    // Try to get authenticated user (optional for checkout)
    if (authHeader) {
      try {
        const token = authHeader.replace("Bearer ", "");
        const { data: userData } = await supabaseService.auth.getUser(token);
        user = userData.user;
        logStep("User authenticated", { userId: user?.id, email: user?.email });
      } catch (error) {
        logStep("User authentication failed, proceeding as guest", { error: error.message });
      }
    }

    const { items } = await req.json();
    if (!items || !Array.isArray(items) || items.length === 0) {
      throw new Error("No items provided for checkout");
    }
    logStep("Checkout items received", { itemCount: items.length });

    const stripe = new Stripe(stripeKey, { apiVersion: "2023-10-16" });

    // Calculate total amount and prepare line items
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          description: `${item.brand} - ${item.description}`,
        },
        unit_amount: item.price * 100, // Convert dollars to cents
      },
      quantity: item.quantity,
    }));

    const totalAmount = items.reduce((total: number, item: any) => 
      total + (item.price * item.quantity), 0
    );

    logStep("Line items prepared", { totalAmount, lineItemCount: lineItems.length });

    // Check if customer exists (if user is authenticated)
    let customerId;
    if (user?.email) {
      const customers = await stripe.customers.list({ email: user.email, limit: 1 });
      if (customers.data.length > 0) {
        customerId = customers.data[0].id;
        logStep("Existing customer found", { customerId });
      }
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      customer_email: customerId ? undefined : (user?.email || "guest@example.com"),
      line_items: lineItems,
      mode: "payment",
      success_url: `${req.headers.get("origin")}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get("origin")}/checkout/cancel`,
      metadata: {
        user_id: user?.id || "guest",
        item_count: items.length.toString(),
        total_amount: totalAmount.toString(),
      },
    });

    logStep("Checkout session created", { sessionId: session.id });

    // Create order record in database
    const orderData = {
      user_id: user?.id || null,
      stripe_session_id: session.id,
      amount: totalAmount,
      currency: "usd",
      status: "pending",
      items: items,
    };

    const { error: orderError } = await supabaseService
      .from("orders")
      .insert(orderData);

    if (orderError) {
      logStep("Order creation failed", { error: orderError.message });
      // Don't fail the checkout, just log the error
    } else {
      logStep("Order created successfully", { orderId: session.id });
    }

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in create-checkout", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});