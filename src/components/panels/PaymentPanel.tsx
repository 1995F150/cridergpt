import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, CreditCard, Star, Zap } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { usePlanConfigurations } from "@/hooks/usePlanConfigurations";
import { ManageSubscription } from "@/components/ManageSubscription";

export function PaymentPanel() {
  const { toast } = useToast();
  const [loading, setLoading] = useState<string | null>(null);
  const { plans } = usePlanConfigurations();

  // Stripe price IDs (updated March 2026)
  const priceIdMap: Record<string, string> = {
    plus: "price_1TExZhP90uC07RqGdJ8loF2z",
    pro: "price_1TExa8P90uC07RqGHYMMlGbX",
  };

  const iconMap: Record<string, React.ReactNode> = {
    free: <CreditCard className="h-6 w-6" />,
    plus: <Zap className="h-6 w-6" />,
    pro: <Star className="h-6 w-6" />,
  };

  const handlePlanSelect = async (planName: string) => {
    const priceId = priceIdMap[planName];

    if (!priceId && planName !== "free") {
      toast({
        title: "Error",
        description: "Invalid plan selected.",
        variant: "destructive",
      });
      return;
    }

    if (planName === "free") {
      window.location.href = "/auth";
      return;
    }

    setLoading(planName);

    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        toast({
          title: "Authentication Required",
          description: "Please sign in to subscribe or purchase a plan.",
          variant: "destructive",
        });
        window.location.href = "/auth";
        return;
      }

      const { data, error } = await supabase.functions.invoke(
        'create-checkout',
        {
          body: {
            priceId,
            planName,
          },
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        }
      );

      if (error) throw error;
      if (data?.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned.");
      }
    } catch (error: any) {
      console.error("Payment error:", error);
      toast({
        title: "Payment Error",
        description: error.message || "Failed to create checkout session",
        variant: "destructive",
      });
    } finally {
      setLoading(null);
    }
  };


  return (
    <div className="panel h-full w-full p-4 sm:p-6 overflow-y-auto">
      <div className="max-w-6xl mx-auto space-y-8 pb-6">
        <div className="text-center space-y-3">
          <p className="text-sm font-medium text-primary">CriderGPT subscriptions</p>
          <h1 className="text-3xl font-bold text-foreground">
            Plans & billing
          </h1>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            Start with everyday AI assistance. Choose more capacity for your projects, files, and advanced work.
          </p>
        </div>

        <ManageSubscription />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 pt-3">
          {plans.map((plan) => (
            <Card
              key={plan.plan_name}
              className={`relative min-w-0 flex flex-col transition-colors ${
                plan.plan_name === "pro"
                  ? "border-2 border-primary bg-card"
                  : "border border-border hover:border-primary/50"
              }`}
            >
              {plan.plan_name === "pro" && (
                <Badge
                  variant="secondary"
                  className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground border-0 whitespace-nowrap"
                >
                  Advanced work
                </Badge>
              )}

              <CardHeader className="text-center pt-8">
                <div className="flex items-center justify-center mb-2 text-primary">
                  {iconMap[plan.plan_name] || <CreditCard className="h-6 w-6" />}
                </div>
                <CardTitle className="text-xl break-words">{plan.plan_display_name}</CardTitle>
                <CardDescription>
                  {plan.plan_name === "free" && "Everyday chat and essential tools"}
                  {plan.plan_name === "plus" && "More room for projects and creative work"}
                  {plan.plan_name === "pro" && "Higher limits for demanding workflows"}
                </CardDescription>
                <div className="flex items-baseline justify-center mt-4">
                  <span className="text-4xl font-bold text-primary">
                    ${plan.price_monthly}
                  </span>
                  <span className="text-muted-foreground ml-1">
                    /month
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col">
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground break-words min-w-0">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full mt-auto"
                  variant={plan.plan_name === "free" ? "outline" : "default"}
                  size="lg"
                  disabled={loading === plan.plan_name}
                  onClick={() => handlePlanSelect(plan.plan_name)}
                >
                  {loading === plan.plan_name
                    ? "Processing..."
                    : plan.plan_name === "free"
                    ? "Get Started Free"
                    : "Subscribe Now"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
