import Link from "next/link";
import {
  Brain,
  FileText,
  Shield,
  Clock,
  Users,
  Sparkles,
  Check,
  ChevronDown,
  Stethoscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Generation",
    description:
      "Generate comprehensive clinical notes from brief session highlights using advanced AI technology.",
  },
  {
    icon: FileText,
    title: "Multiple Note Types",
    description:
      "Support for SOAP, DAP, Progress Notes, and Treatment Plans \u2014 all formatted to clinical standards.",
  },
  {
    icon: Shield,
    title: "HIPAA-Conscious Design",
    description:
      "Built with privacy in mind. Your client data is encrypted and protected with row-level security.",
  },
  {
    icon: Clock,
    title: "Save Hours Weekly",
    description:
      "Reduce documentation time by up to 75%. Spend more time with clients, less time on paperwork.",
  },
  {
    icon: Users,
    title: "Client Management",
    description:
      "Organize client records, track session history, and maintain comprehensive documentation.",
  },
  {
    icon: Sparkles,
    title: "Clinical Accuracy",
    description:
      "AI trained on clinical terminology and documentation standards for professional-grade output.",
  },
];

const pricingFeatures = [
  "Unlimited AI note generation",
  "SOAP, DAP, Progress Notes & Treatment Plans",
  "Client management system",
  "Save, edit, and export notes",
  "Clinical terminology & formatting",
  "Secure data encryption",
  "7-day free trial",
  "Cancel anytime",
];

const faqs = [
  {
    question: "How does AI note generation work?",
    answer:
      "Simply enter your session highlights \u2014 key topics discussed, interventions used, and client observations. Our AI generates a complete, professionally formatted clinical note in seconds. You can then review, edit, and save the note.",
  },
  {
    question: "Is my client data secure?",
    answer:
      "Absolutely. We use Supabase with row-level security, ensuring each therapist can only access their own data. All data is encrypted in transit and at rest. We never share or sell your data.",
  },
  {
    question: "What note formats are supported?",
    answer:
      "We support SOAP notes (Subjective, Objective, Assessment, Plan), DAP notes (Data, Assessment, Plan), Progress Notes, and Treatment Plans. Each format follows clinical documentation standards.",
  },
  {
    question: "Can I edit the generated notes?",
    answer:
      "Yes! Every generated note can be fully edited before saving. The AI provides a strong starting point, and you maintain complete control over the final documentation.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes, we offer a 7-day free trial with full access to all features. No credit card required to start. You can upgrade to the Pro plan at $49/month anytime.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes, you can cancel your subscription at any time through your account settings. You will continue to have access until the end of your current billing period.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Stethoscope className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">TherapyNotes AI</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </a>
              <a
                href="#faq"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                FAQ
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Log in
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Start Free Trial</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-full px-4 py-1.5 mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">
              AI-Powered Clinical Documentation
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground max-w-4xl mx-auto">
            Clinical Notes Generated in{" "}
            <span className="text-primary">Seconds</span>, Not Hours
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Stop spending hours on documentation. Enter your session highlights
            and let AI generate professional SOAP notes, DAP notes, Progress
            Notes, and Treatment Plans instantly.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="text-base px-8">
                Start Free 7-Day Trial
              </Button>
            </Link>
            <a href="#features">
              <Button variant="outline" size="lg" className="text-base px-8">
                See How It Works
              </Button>
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            No credit card required &bull; Cancel anytime
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Everything You Need for Clinical Documentation
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Purpose-built for mental health professionals. Streamline your
              documentation workflow with AI-powered tools.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="border-0 shadow-sm hover:shadow-md transition-shadow"
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              One plan with everything you need. Start with a free trial and
              upgrade when you&apos;re ready.
            </p>
          </div>
          <div className="max-w-lg mx-auto">
            <Card className="border-2 border-primary shadow-lg">
              <CardHeader className="text-center pb-8 pt-8">
                <div className="inline-flex items-center gap-1 bg-primary text-primary-foreground rounded-full px-3 py-1 text-sm font-medium mx-auto mb-4">
                  Most Popular
                </div>
                <CardTitle className="text-2xl">Pro Plan</CardTitle>
                <div className="mt-4">
                  <span className="text-5xl font-bold">$49</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  7-day free trial included
                </p>
              </CardHeader>
              <CardContent className="pb-8">
                <ul className="space-y-3">
                  {pricingFeatures.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className="block mt-8">
                  <Button className="w-full" size="lg">
                    Start Free Trial
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group bg-white rounded-lg border p-6"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-medium text-lg">{faq.question}</span>
                  <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Ready to Save Hours on Documentation?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Join therapists who are already using AI to streamline their clinical
            notes. Start your free trial today.
          </p>
          <Link href="/signup" className="inline-block mt-8">
            <Button size="lg" className="text-base px-8">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Stethoscope className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">TherapyNotes AI</span>
            </div>
            <div className="flex items-center gap-8">
              <a
                href="#features"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </a>
              <a
                href="#faq"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                FAQ
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} TherapyNotes AI. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
