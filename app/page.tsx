'use client'

import Link from "next/link"
import { Shield, Zap, CheckCircle, ArrowRight, Phone, Menu, X, Car, Home, Briefcase } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function AgencyLandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // 🔴 IMPORTANT: Replace this with your actual Vercel App URL!
  // Example: "https://agency-app-final.vercel.app"
  const QUOTE_APP_URL = "https://agency-app-final.vercel.app" 

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold">Hinge Insurance</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
            <Link href="#why-us" className="text-sm font-medium hover:text-primary transition-colors">Why Us</Link>
            <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
            <Button asChild>
              <a href={QUOTE_APP_URL}>Get a Quote</a>
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden border-t p-4 space-y-4 bg-background">
            <Link href="#services" className="block text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Services</Link>
            <Link href="#why-us" className="block text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Why Us</Link>
            <Link href="#contact" className="block text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            <Button className="w-full" asChild>
              <a href={QUOTE_APP_URL}>Get a Quote</a>
            </Button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Insurance Made <span className="text-primary">Simple.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Get personalized coverage for your home, auto, and business in minutes. 
              No paperwork, no phone tag—just great rates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 h-12" asChild>
                <a href={QUOTE_APP_URL}>
                  Start Your Quote <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 h-12">
                Call (555) 123-4567
              </Button>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" /> Licensed Agents
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" /> Secure Data
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" /> Fast Claims
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">We've Got You Covered</h2>
              <p className="text-muted-foreground">Comprehensive protection for everything that matters.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Auto Card */}
              <div className="bg-background p-8 rounded-2xl border hover:border-primary/50 transition-all shadow-sm">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <Car className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Auto Insurance</h3>
                <p className="text-muted-foreground mb-6">
                  Comprehensive coverage for your vehicles. Liability, collision, and roadside assistance.
                </p>
                <Link href={QUOTE_APP_URL} className="text-primary font-medium flex items-center hover:underline">
                  Get Auto Quote <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>

              {/* Home Card */}
              <div className="bg-background p-8 rounded-2xl border hover:border-primary/50 transition-all shadow-sm">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <Home className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Homeowners</h3>
                <p className="text-muted-foreground mb-6">
                  Protect your biggest investment. Coverage for fire, theft, and natural disasters.
                </p>
                <Link href={QUOTE_APP_URL} className="text-primary font-medium flex items-center hover:underline">
                  Get Home Quote <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>

              {/* Commercial Card */}
              <div className="bg-background p-8 rounded-2xl border hover:border-primary/50 transition-all shadow-sm">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Commercial</h3>
                <p className="text-muted-foreground mb-6">
                  Liability and property insurance for businesses of all sizes. Keep your company safe.
                </p>
                <Link href={QUOTE_APP_URL} className="text-primary font-medium flex items-center hover:underline">
                  Get Business Quote <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why Us Section */}
        <section id="why-us" className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px] rounded-2xl bg-slate-200 overflow-hidden">
                {/* Placeholder for an agency photo */}
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-muted">
                  [Agency Team Photo Placeholder]
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-6">Why Choose Hinge Insurance?</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Lightning Fast Quotes</h4>
                      <p className="text-muted-foreground">We use modern technology to get you a price in minutes, not days.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Trusted & Secure</h4>
                      <p className="text-muted-foreground">Your data is encrypted and we only work with A-rated carriers.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Real People</h4>
                      <p className="text-muted-foreground">Questions? Call us and speak to a licensed agent right here in town.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to save on your insurance?</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join hundreds of happy clients who switched to Hinge Insurance. It takes less than 3 minutes to get started.
            </p>
            <Button size="lg" variant="secondary" className="text-lg px-8 h-12 text-primary" asChild>
              <a href={QUOTE_APP_URL}>
                Get Your Free Quote Now
              </a>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 text-white mb-4">
              <Shield className="w-6 h-6" />
              <span className="text-lg font-bold">Hinge Insurance</span>
            </div>
            <p className="text-sm opacity-70">
              Protecting what matters most since 2024.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>123 Main Street</li>
              <li>Cityville, ST 12345</li>
              <li>(555) 123-4567</li>
              <li>hello@hingeinsurance.com</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Auto Insurance</li>
              <li>Home Insurance</li>
              <li>Business Insurance</li>
              <li>Life Insurance</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Licenses</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-xs opacity-50">
          © 2024 Hinge Insurance Agency. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
