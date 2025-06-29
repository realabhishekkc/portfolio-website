"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Loader2, CheckCircle, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error" | null
    message: string | null
  }>({ type: null, message: null })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormStatus({ type: null, message: null })

    try {
      // Client-side validation
      if (!formState.name || !formState.email || !formState.message) {
        throw new Error("Please fill in all fields")
      }

      if (!formState.email.includes("@")) {
        throw new Error("Please enter a valid email address")
      }

      // Send the form data to our API route
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong")
      }

      // Success! Clear the form
      setFormState({ name: "", email: "", message: "" })
      setFormStatus({
        type: "success",
        message: data.message || "Your message has been sent successfully!",
      })

      // Reset success message after 5 seconds
      setTimeout(() => {
        setFormStatus({ type: null, message: null })
      }, 5000)
    } catch (error) {
      console.error("Form submission error:", error)
      setFormStatus({
        type: "error",
        message: error instanceof Error ? error.message : "An error occurred. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {formStatus.type && (
        <Alert
          variant={formStatus.type === "success" ? "default" : "destructive"}
          className={formStatus.type === "success" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}
        >
          {formStatus.type === "success" ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <AlertDescription>{formStatus.message}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <div className="relative">
          <Input
            id="name"
            name="name"
            value={formState.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
            disabled={isSubmitting}
          />
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: formState.name ? "100%" : "0%" }}
            className="absolute bottom-0 left-0 h-0.5 bg-primary"
          ></motion.span>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <div className="relative">
          <Input
            id="email"
            name="email"
            type="email"
            value={formState.email}
            onChange={handleChange}
            placeholder="Your email address"
            required
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
            disabled={isSubmitting}
          />
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: formState.email ? "100%" : "0%" }}
            className="absolute bottom-0 left-0 h-0.5 bg-primary"
          ></motion.span>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <div className="relative">
          <Textarea
            id="message"
            name="message"
            value={formState.message}
            onChange={handleChange}
            placeholder="Your message"
            required
            className="min-h-32 transition-all duration-300 focus:ring-2 focus:ring-primary/20"
            disabled={isSubmitting}
          />
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: formState.message ? "100%" : "0%" }}
            className="absolute bottom-0 left-0 h-0.5 bg-primary"
          ></motion.span>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  )
}
