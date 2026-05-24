"use client"

import { useState } from "react"
import { LandingPage } from "@/components/auth/landing-page"
import { RegistrationForm } from "@/components/auth/registration-form"
import { OTPVerification } from "@/components/auth/otp-verification"
import { useAuth, generateUserId, getDemoUser } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

type AuthStep = "landing" | "register" | "verify"

interface FormData {
  fullName: string
  email: string
  phone: string
  gender: string
}

export default function HomePage() {
  const [step, setStep] = useState<AuthStep>("landing")
  const [formData, setFormData] = useState<FormData | null>(null)
  const { login, isAuthenticated } = useAuth()
  const router = useRouter()

  // Redirect if already authenticated
  if (isAuthenticated) {
    router.push("/dashboard")
    return null
  }

  const handleGetStarted = () => {
    setStep("register")
  }

  const handleRegistrationSubmit = (data: FormData) => {
    setFormData(data)
    setStep("verify")
  }

  const handleVerificationComplete = () => {
    if (!formData) return

    // Check if this is a demo admin user
    const demoUser = getDemoUser(formData.email)
    
    if (demoUser) {
      login(demoUser)
    } else {
      // Create new user
      login({
        id: generateUserId(),
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        gender: formData.gender,
        role: "user",
        createdAt: new Date().toISOString(),
      })
    }

    router.push("/dashboard")
  }

  const handleBackToRegister = () => {
    setStep("register")
  }

  return (
    <main className="min-h-screen bg-background">
      {step === "landing" && <LandingPage onGetStarted={handleGetStarted} />}
      
      {step === "register" && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <RegistrationForm onSubmit={handleRegistrationSubmit} />
        </div>
      )}
      
      {step === "verify" && formData && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <OTPVerification
            email={formData.email}
            onVerify={handleVerificationComplete}
            onBack={handleBackToRegister}
          />
        </div>
      )}
    </main>
  )
}
