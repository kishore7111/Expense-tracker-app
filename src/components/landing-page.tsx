'use client';

import Link from 'next/link';
import Image from 'next/image';
import { DollarSign, BarChart, BrainCircuit, ShieldCheck, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <DollarSign />,
    title: 'Effortless Expense Tracking',
    description: 'Log your expenses in seconds. Just enter a title and amount, and let our AI handle the rest.',
  },
  {
    icon: <BrainCircuit />,
    title: 'AI-Powered Categorization',
    description: 'Forget manual sorting. Expense Tracker automatically categorizes your expenses, saving you time and effort.',
  },
  {
    icon: <BarChart />,
    title: 'Visual Insights',
    description: 'Understand your spending at a glance with beautiful charts and a clear, concise dashboard.',
  },
  {
    icon: <ShieldCheck />,
    title: 'Secure & Private',
    description: 'Your financial data is yours alone. We use Firebase to ensure your information is always secure.',
  },
];

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const featureImage1 = PlaceHolderImages.find(p => p.id === 'feature1');
  const featureImage2 = PlaceHolderImages.find(p => p.id === 'feature2');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b glass">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6 mx-auto">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary md:text-2xl transition-transform hover:scale-105">
            <Wallet className="h-7 w-7" />
            <span className="font-headline tracking-tight">Expense Tracker</span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm font-semibold text-muted-foreground transition-all hover:text-primary">
              Features
            </Link>
            <Link href="#pricing" className="text-sm font-semibold text-muted-foreground transition-all hover:text-primary">
              Pricing
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild className="hover:bg-primary/10">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild className="shadow-lg shadow-primary/20">
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative w-full py-24 md:py-40 lg:py-56 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-blue-500/5 -z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10 opacity-50 animate-pulse" />

          <div className="container px-4 md:px-6 mx-auto relative">
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="space-y-4 animate-slow-fade">
                <h1 className="text-5xl font-extrabold tracking-tighter sm:text-6xl xl:text-8xl/none">
                  Take Control of Your <br />
                  <span className="text-gradient">Financial Future</span>
                </h1>
                <p className="max-w-[700px] text-muted-foreground md:text-2xl mx-auto leading-relaxed">
                  The smart, simple, and AI-powered way to track your expenses. Let our intelligent categorization do the work while you manage your wealth.
                </p>
              </div>
              <div className="flex flex-col gap-4 min-[400px]:flex-row justify-center">
                <Button size="lg" asChild className="h-14 px-10 text-lg rounded-full shadow-xl shadow-primary/30 transition-all hover:scale-105">
                  <Link href="/signup">Get Started for Free</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="h-14 px-10 text-lg rounded-full glass hover:bg-white/5 transition-all hover:scale-105">
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-24 md:py-32 bg-secondary/30 relative">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <div className="space-y-2">
                <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary uppercase tracking-wider mb-2">Capabilities</div>
                <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">Intelligence Built-In</h2>
                <p className="max-w-[800px] text-muted-foreground md:text-xl leading-relaxed">
                  Expense Tracker combines cutting-edge AI with a beautiful interface to simplify your financial life.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-sm gap-8 sm:max-w-none sm:grid-cols-2 md:gap-10 lg:grid-cols-4">
              {features.map((feature, idx) => (
                <Card key={feature.title} className="group h-full glass-card hover:bg-card/80 transition-all duration-300 border-white/5 shadow-xl hover:-translate-y-2">
                  <CardHeader className="flex flex-col items-center text-center">
                    <div className="bg-primary/20 p-4 rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Alternating Feature Sections */}
        <section className="w-full py-24 md:py-32 overflow-hidden">
          <div className="container grid items-center gap-12 px-4 md:px-6 lg:grid-cols-2 mx-auto">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                Visualize Your Spending <br />
                <span className="text-primary">At a Glance</span>
              </h2>
              <p className="text-muted-foreground md:text-xl lg:text-lg xl:text-xl leading-relaxed">
                Our interactive dashboard gives you a clear overview of your financial health. See where your money goes and identify opportunities to save with ease.
              </p>
              <div className="flex gap-4">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-2xl font-bold text-primary">100%</span>
                  <span className="text-xs text-muted-foreground uppercase font-bold">Secure</span>
                </div>
                <div className="w-[1px] h-12 bg-border mx-2" />
                <div className="flex flex-col items-center gap-1">
                  <span className="text-2xl font-bold text-primary">AI</span>
                  <span className="text-xs text-muted-foreground uppercase font-bold">Powered</span>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl group-hover:bg-primary/30 transition-all duration-500" />
              {featureImage1 && (
                <Image
                  src={featureImage1.imageUrl}
                  alt="Feature 1"
                  width={600}
                  height={400}
                  data-ai-hint={featureImage1.imageHint}
                  className="relative mx-auto aspect-video overflow-hidden rounded-2xl object-cover shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                />
              )}
            </div>
          </div>
        </section>

        <section className="w-full py-24 md:py-32 bg-secondary/30">
          <div className="container grid items-center gap-12 px-4 md:px-6 lg:grid-cols-2 mx-auto">
            <div className="space-y-6 lg:order-last">
              <h2 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                Intelligent AI <br />
                <span className="text-primary">Categorization</span>
              </h2>
              <p className="text-muted-foreground md:text-xl leading-relaxed">
                Say goodbye to manual data entry. Our AI automatically identifies whether a purchase is "Food", "Transport", or "Bills" based on your input. It's like having a personal accountant in your pocket.
              </p>
              <div className="p-4 rounded-xl bg-card/50 border border-white/10 glass-card">
                <p className="text-sm font-medium italic text-muted-foreground">
                  "Lunch at the bistro" → <span className="text-primary font-bold">Food</span>
                </p>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-500/20 rounded-3xl blur-2xl group-hover:bg-blue-500/30 transition-all duration-500" />
              {featureImage2 && (
                <Image
                  src={featureImage2.imageUrl}
                  alt="Feature 2"
                  width={600}
                  height={400}
                  data-ai-hint={featureImage2.imageHint}
                  className="relative mx-auto aspect-video overflow-hidden rounded-2xl object-cover shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                />
              )}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-24 md:py-40 bg-background relative overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -z-10" />
          <div className="container px-4 md:px-6 mx-auto relative">
            <div className="flex flex-col items-center justify-center space-y-6 text-center max-w-3xl mx-auto">
              <div className="space-y-3">
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-gradient">Start Your Journey Today</h2>
                <p className="text-muted-foreground md:text-2xl leading-relaxed">
                  Experience the future of personal finance. Completely free, no strings attached.
                </p>
              </div>
              <Card className="mt-12 w-full max-w-lg glass-card border-primary/20 shadow-[0_20px_50px_rgba(8,112,184,0.1)] overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-primary to-blue-400" />
                <CardHeader className="pt-10">
                  <CardTitle className="text-5xl font-extrabold text-center tracking-tighter">Free Plan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 p-10 mt-6">
                  <ul className="grid gap-5 text-left">
                    {[
                      'Unlimited Expense Tracking',
                      'AI-Powered Categorization',
                      'Advanced Analytics Dashboard',
                      'Secure Cloud Sync & Backup',
                      'Daily AI Financial Summaries'
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-4 group">
                        <div className="bg-primary/20 p-1.5 rounded-full group-hover:bg-primary/30 transition-colors">
                          <ShieldCheck className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-lg font-medium text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full h-14 text-xl font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform" asChild>
                    <Link href="/signup">Create Account Free</Link>
                  </Button>
                  <p className="text-sm text-center text-muted-foreground">No credit card required. Cancel anytime.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t glass py-12">
        <div className="container flex flex-col items-center justify-between gap-6 px-4 md:px-6 md:flex-row mx-auto text-center md:text-left">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center justify-center md:justify-start gap-2 text-xl font-bold text-primary">
              <Wallet className="h-7 w-7" />
              <span className="font-headline tracking-tighter">Expense Tracker</span>
            </Link>
            <p className="text-sm text-muted-foreground font-medium">Empowering your financial intelligence with AI.</p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-2 text-sm text-muted-foreground">
            <p className="font-medium">&copy; {new Date().getFullYear()} Expense Tracker AI. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
