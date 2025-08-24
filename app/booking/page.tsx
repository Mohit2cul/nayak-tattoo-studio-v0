"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { User, CheckCircle } from "lucide-react"
import { format } from "date-fns"
import Link from "next/link"

const services = [
  { id: "custom", name: "Custom Design", price: "$150-500", duration: "2-6 hours" },
  { id: "traditional", name: "Traditional Tattoo", price: "$100-300", duration: "1-4 hours" },
  { id: "realistic", name: "Realistic Portrait", price: "$200-600", duration: "3-8 hours" },
  { id: "geometric", name: "Geometric Design", price: "$120-400", duration: "2-5 hours" },
  { id: "blackwork", name: "Blackwork", price: "$100-350", duration: "1-5 hours" },
  { id: "fineline", name: "Fine Line", price: "$80-250", duration: "1-3 hours" },
  { id: "coverup", name: "Cover-up", price: "$200-800", duration: "3-10 hours" },
  { id: "consultation", name: "Consultation Only", price: "$50", duration: "30 minutes" },
]

const artists = [
  { id: "raj", name: "Raj Nayak", specialty: "Traditional & Realistic", experience: "8 years" },
  { id: "priya", name: "Priya Sharma", specialty: "Fine Line & Geometric", experience: "5 years" },
  { id: "arjun", name: "Arjun Patel", specialty: "Blackwork & Cover-ups", experience: "6 years" },
  { id: "maya", name: "Maya Singh", specialty: "Custom Designs", experience: "4 years" },
]

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

export default function BookingPage() {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedService, setSelectedService] = useState("")
  const [selectedArtist, setSelectedArtist] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
    size: "",
    placement: "",
    budget: "",
  })
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined" && window.gsap) {
      const gsap = window.gsap

      gsap.fromTo(".booking-step", { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" })
    }
  }, [currentStep])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    // Here you would typically send the data to your backend
    console.log("Booking submitted:", {
      ...formData,
      selectedDate,
      selectedTime,
      selectedService,
      selectedArtist,
    })
    setIsSubmitted(true)
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return selectedService && selectedArtist
      case 2:
        return selectedDate && selectedTime
      case 3:
        return formData.name && formData.email && formData.phone
      case 4:
        return formData.description
      default:
        return false
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="max-w-md w-full bg-card border-border text-center">
          <CardContent className="p-8">
            <CheckCircle className="w-16 h-16 text-secondary mx-auto mb-4" />
            <h2 className="text-2xl font-heading font-bold text-card-foreground mb-4">Booking Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for booking with Nayak Tattoo Studio. We'll contact you within 24 hours to confirm your
              appointment details.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground mb-6">
              <p>
                <strong>Service:</strong> {services.find((s) => s.id === selectedService)?.name}
              </p>
              <p>
                <strong>Artist:</strong> {artists.find((a) => a.id === selectedArtist)?.name}
              </p>
              <p>
                <strong>Date:</strong> {selectedDate ? format(selectedDate, "PPP") : ""}
              </p>
              <p>
                <strong>Time:</strong> {selectedTime}
              </p>
            </div>
            <Link href="/">
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">Back to Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-secondary-foreground font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-heading font-bold text-foreground">Nayak Tattoo Studio</span>
            </Link>
            <Link href="/">
              <Button
                variant="outline"
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
              >
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-4">Book Your Appointment</h1>
            <p className="text-xl text-muted-foreground">
              Let's create something amazing together. Follow the steps below to schedule your session.
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      step <= currentStep ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 mx-2 ${step < currentStep ? "bg-secondary" : "bg-muted"}`} />}
                </div>
              ))}
            </div>
          </div>

          {/* Booking Steps */}
          <Card className="booking-step bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">
                {currentStep === 1 && "Step 1: Choose Service & Artist"}
                {currentStep === 2 && "Step 2: Select Date & Time"}
                {currentStep === 3 && "Step 3: Personal Information"}
                {currentStep === 4 && "Step 4: Tattoo Details"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Service & Artist Selection */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <Label className="text-card-foreground mb-4 block">Select Service</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {services.map((service) => (
                        <Card
                          key={service.id}
                          className={`cursor-pointer transition-all duration-200 ${
                            selectedService === service.id
                              ? "border-secondary bg-secondary/10"
                              : "border-border hover:border-secondary/50"
                          }`}
                          onClick={() => setSelectedService(service.id)}
                        >
                          <CardContent className="p-4">
                            <h3 className="font-semibold text-card-foreground">{service.name}</h3>
                            <p className="text-sm text-muted-foreground">{service.price}</p>
                            <p className="text-sm text-muted-foreground">{service.duration}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-card-foreground mb-4 block">Select Artist</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {artists.map((artist) => (
                        <Card
                          key={artist.id}
                          className={`cursor-pointer transition-all duration-200 ${
                            selectedArtist === artist.id
                              ? "border-secondary bg-secondary/10"
                              : "border-border hover:border-secondary/50"
                          }`}
                          onClick={() => setSelectedArtist(artist.id)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-3">
                              <User className="w-8 h-8 text-secondary" />
                              <div>
                                <h3 className="font-semibold text-card-foreground">{artist.name}</h3>
                                <p className="text-sm text-muted-foreground">{artist.specialty}</p>
                                <p className="text-sm text-muted-foreground">{artist.experience}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Date & Time Selection */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <Label className="text-card-foreground mb-4 block">Select Date</Label>
                    <div className="flex justify-center">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => date < new Date() || date.getDay() === 0}
                        className="rounded-md border border-border"
                      />
                    </div>
                  </div>

                  {selectedDate && (
                    <div>
                      <Label className="text-card-foreground mb-4 block">Select Time</Label>
                      <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                        {timeSlots.map((time) => (
                          <Button
                            key={time}
                            variant={selectedTime === time ? "default" : "outline"}
                            onClick={() => setSelectedTime(time)}
                            className={
                              selectedTime === time
                                ? "bg-secondary text-secondary-foreground"
                                : "border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                            }
                          >
                            {time}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Personal Information */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-card-foreground">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="mt-2"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-card-foreground">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="mt-2"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-card-foreground">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="mt-2"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="size" className="text-card-foreground">
                        Approximate Size
                      </Label>
                      <Select onValueChange={(value) => handleInputChange("size", value)}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="small">Small (2-4 inches)</SelectItem>
                          <SelectItem value="medium">Medium (4-8 inches)</SelectItem>
                          <SelectItem value="large">Large (8+ inches)</SelectItem>
                          <SelectItem value="sleeve">Sleeve/Large piece</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="budget" className="text-card-foreground">
                        Budget Range
                      </Label>
                      <Select onValueChange={(value) => handleInputChange("budget", value)}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select budget" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-200">Under $200</SelectItem>
                          <SelectItem value="200-500">$200 - $500</SelectItem>
                          <SelectItem value="500-1000">$500 - $1000</SelectItem>
                          <SelectItem value="1000-plus">$1000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Tattoo Details */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="placement" className="text-card-foreground">
                      Body Placement
                    </Label>
                    <Input
                      id="placement"
                      value={formData.placement}
                      onChange={(e) => handleInputChange("placement", e.target.value)}
                      className="mt-2"
                      placeholder="e.g., forearm, shoulder, back"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description" className="text-card-foreground">
                      Describe Your Tattoo Idea *
                    </Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      className="mt-2 min-h-32"
                      placeholder="Please describe your tattoo idea in detail. Include style preferences, colors, themes, or any reference images you have in mind."
                    />
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h3 className="font-semibold text-card-foreground mb-2">Booking Summary</h3>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>
                        <strong>Service:</strong> {services.find((s) => s.id === selectedService)?.name}
                      </p>
                      <p>
                        <strong>Artist:</strong> {artists.find((a) => a.id === selectedArtist)?.name}
                      </p>
                      <p>
                        <strong>Date:</strong> {selectedDate ? format(selectedDate, "PPP") : ""}
                      </p>
                      <p>
                        <strong>Time:</strong> {selectedTime}
                      </p>
                      <p>
                        <strong>Estimated Price:</strong> {services.find((s) => s.id === selectedService)?.price}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <Button
                  variant="outline"
                  onClick={handlePrevStep}
                  disabled={currentStep === 1}
                  className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                >
                  Previous
                </Button>
                {currentStep < 4 ? (
                  <Button
                    onClick={handleNextStep}
                    disabled={!isStepValid()}
                    className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  >
                    Next Step
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!isStepValid()}
                    className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  >
                    Book Appointment
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
