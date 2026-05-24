"use client"

import { useState, useRef, useEffect } from "react"
import { ArrowRight, Leaf, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DEMO_OTP_CODES } from "@/lib/auth-context"

interface OTPVerificationProps {
  email: string
  onVerify: () => void
  onBack: () => void
}

export function OTPVerification({ email, onVerify, onBack }: OTPVerificationProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [error, setError] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [resendCountdown, setResendCountdown] = useState(30)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => setResendCountdown(resendCountdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendCountdown])

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Handle paste
      const digits = value.replace(/\D/g, "").slice(0, 6).split("")
      const newOtp = [...otp]
      digits.forEach((digit, i) => {
        if (index + i < 6) {
          newOtp[index + i] = digit
        }
      })
      setOtp(newOtp)
      const nextIndex = Math.min(index + digits.length, 5)
      inputRefs.current[nextIndex]?.focus()
      return
    }

    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    setError("")

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerify = async () => {
    const otpCode = otp.join("")
    
    if (otpCode.length !== 6) {
      setError("Please enter all 6 digits")
      return
    }

    setIsVerifying(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check against demo OTP codes
    if (DEMO_OTP_CODES.includes(otpCode)) {
      onVerify()
    } else {
      setError("Invalid OTP. Try: 123456, 111111, or 000000")
      setIsVerifying(false)
    }
  }

  const handleResend = () => {
    setResendCountdown(30)
    setOtp(["", "", "", "", "", ""])
    setError("")
    inputRefs.current[0]?.focus()
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-card rounded-2xl p-8 shadow-xl border border-border">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
            <Leaf className="w-8 h-8 text-primary-foreground" />
          </div>
        </div>

        {/* Header */}
        <h1 className="text-2xl font-bold text-center text-foreground mb-2">
          Verify Your Email
        </h1>
        <p className="text-center text-muted-foreground mb-2">
          {"We've sent a verification code to"}
        </p>
        <p className="text-center text-primary font-medium mb-8">{email}</p>

        {/* Demo Notice */}
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 mb-6">
          <p className="text-sm text-center text-muted-foreground">
            Demo OTPs: <span className="text-primary font-mono">123456</span>, <span className="text-primary font-mono">111111</span>, or <span className="text-primary font-mono">000000</span>
          </p>
        </div>

        {/* OTP Input */}
        <div className="flex justify-center gap-2 mb-6">
          {otp.map((digit, index) => (
            <Input
              key={index}
              ref={(el) => { inputRefs.current[index] = el }}
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 text-center text-xl font-bold bg-input border-border focus:border-primary"
            />
          ))}
        </div>

        {error && (
          <p className="text-sm text-destructive text-center mb-4">{error}</p>
        )}

        <Button
          onClick={handleVerify}
          disabled={isVerifying}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mb-4"
        >
          {isVerifying ? "Verifying..." : "Verify Email"}
          {!isVerifying && <ArrowRight className="w-4 h-4 ml-2" />}
        </Button>

        <div className="flex items-center justify-center gap-2 text-sm">
          <span className="text-muted-foreground">{"Didn't receive the code?"}</span>
          {resendCountdown > 0 ? (
            <span className="text-muted-foreground">Resend in {resendCountdown}s</span>
          ) : (
            <button
              onClick={handleResend}
              className="text-primary hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              Resend
            </button>
          )}
        </div>

        <button
          onClick={onBack}
          className="w-full mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Back to registration
        </button>
      </div>
    </div>
  )
}
