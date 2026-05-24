"use client"

import { Leaf, Shield, BarChart3, MapPin, ArrowRight, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

interface LandingPageProps {
  onGetStarted: () => void
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: MapPin,
      title: "Report Issues",
      description: "Report pollution, waste, or illegal dumping with location",
    },
    {
      icon: Shield,
      title: "Track Status",
      description: "Monitor the progress of your reported issues",
    },
    {
      icon: BarChart3,
      title: "View Analytics",
      description: "Access environmental statistics and dashboards",
    },
    {
      icon: Lock,
      title: "Secure Platform",
      description: "Your data is protected with advanced security",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Logo and Title */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Leaf className="w-10 h-10 text-primary-foreground" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Local Eco-Tracker
        </h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Monitor, report, and manage local environmental issues in your community
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full mb-12">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <Button
        onClick={onGetStarted}
        size="lg"
        className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
      >
        Get Started
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>

      <p className="text-sm text-muted-foreground mt-4">
        Free to use - No credit card required
      </p>

      {/* Footer */}
      <footer className="fixed bottom-4 text-center">
        <p className="text-sm text-muted-foreground">
          Secured with advanced encryption
        </p>
      </footer>
    </div>
  )
}
