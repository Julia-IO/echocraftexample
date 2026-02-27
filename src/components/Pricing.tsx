import { useLocale } from "@/lib/localeContext";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, User, Users } from "lucide-react";

export function Pricing() {
  const { strings } = useLocale();
  const { pricing } = strings;

  const renderPlanCard = (
    plan: typeof pricing.creator.starter,
    tier: 'starter' | 'pro' | 'max',
    isPopular = false
  ) => (
    <div
      className={`relative flex flex-col p-6 rounded-xl border transition-all duration-300 hover:shadow-lg ${
        isPopular
          ? 'border-primary bg-card shadow-lg shadow-primary/10'
          : 'border-border bg-card hover:border-primary/50'
      }`}
    >
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
            {pricing.tierLabels.popular}
          </span>
        </div>
      )}

      {/* Plan Header */}
      <div className="mb-6">
        <h3 className="font-display text-xl font-semibold text-foreground mb-1">
          {plan.name}
        </h3>
        <p className="text-sm text-muted-foreground">{plan.tagline}</p>
      </div>

      {/* Price */}
      <div className="mb-6">
        <span className="font-display text-4xl font-bold text-foreground">{plan.price}</span>
        <span className="text-muted-foreground">{pricing.perMonth}</span>
      </div>

      {/* CTA */}
      <Button
        variant={isPopular ? 'default' : 'outline'}
        className={`w-full mb-6 ${isPopular ? 'glow-primary' : ''}`}
      >
        {tier === 'max' ? pricing.cta.contactSales : pricing.cta.getStarted}
      </Button>

      {/* Features */}
      <div className="flex-1 space-y-3">
        {plan.features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <span className="text-sm text-muted-foreground">{feature}</span>
          </div>
        ))}
      </div>

      {/* Limits */}
      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">Limits</p>
        {plan.limits.map((limit, index) => (
          <p key={index} className="text-sm text-muted-foreground">{limit}</p>
        ))}
      </div>
    </div>
  );

  return (
    <section id="pricing" className="py-24 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 waveform-bg opacity-30" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-secondary/10 rounded-full blur-[100px]" />

      <div className="container relative z-10 mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">{pricing.sectionTitle}</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            {pricing.sectionSubtitle}
          </p>
        </div>

        {/* Audience Tabs */}
        <Tabs defaultValue="creator" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="grid w-full max-w-md grid-cols-2 bg-muted/50">
              <TabsTrigger value="creator" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <User className="w-4 h-4 mr-2" />
                <div className="text-left">
                  <div className="font-medium">{pricing.audienceTabs.creator}</div>
                </div>
              </TabsTrigger>
              <TabsTrigger value="studio" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Users className="w-4 h-4 mr-2" />
                <div className="text-left">
                  <div className="font-medium">{pricing.audienceTabs.studio}</div>
                </div>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Creator Plans */}
          <TabsContent value="creator" className="mt-0">
            <p className="text-center text-muted-foreground mb-8">{pricing.audienceTabs.creatorDescription}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {renderPlanCard(pricing.creator.starter, 'starter')}
              {renderPlanCard(pricing.creator.pro, 'pro', true)}
              {renderPlanCard(pricing.creator.max, 'max')}
            </div>
          </TabsContent>

          {/* Studio Plans */}
          <TabsContent value="studio" className="mt-0">
            <p className="text-center text-muted-foreground mb-8">{pricing.audienceTabs.studioDescription}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {renderPlanCard(pricing.studio.starter, 'starter')}
              {renderPlanCard(pricing.studio.pro, 'pro', true)}
              {renderPlanCard(pricing.studio.max, 'max')}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
