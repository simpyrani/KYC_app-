"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Globe,
  Shield,
  FileText,
  Camera,
  User,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Upload,
  Eye,
  Wifi,
  WifiOff,
  AlertCircle,
  Brain,
  Volume2,
  VolumeX,
  Award as IdCard,
  CreditCard,
  Car,
  Download,
  Share,
  HelpCircle,
} from "lucide-react"

type Step = "language" | "welcome" | "document-type" | "document-capture" | "face-auth" | "review" | "success" | "error"

interface KYCData {
  language: string
  documentType: string
  documentImage: string | null
  faceImage: string | null
  extractedData: {
    name: string
    documentNumber: string
    address: string
  } | null
}

export default function InteractivePrototype() {
  const [currentStep, setCurrentStep] = useState<Step>("language")
  const [isOnline, setIsOnline] = useState(true)
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [aiAssistantActive, setAiAssistantActive] = useState(false)
  const [progress, setProgress] = useState(0)
  const [kycData, setKycData] = useState<KYCData>({
    language: "",
    documentType: "",
    documentImage: null,
    faceImage: null,
    extractedData: null,
  })
  const [showAiTip, setShowAiTip] = useState(false)
  const [documentQuality, setDocumentQuality] = useState<"good" | "poor" | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const steps: Step[] = ["language", "welcome", "document-type", "document-capture", "face-auth", "review", "success"]

  useEffect(() => {
    const stepIndex = steps.indexOf(currentStep)
    setProgress((stepIndex / (steps.length - 1)) * 100)
  }, [currentStep])

  const handleLanguageSelect = (language: string) => {
    setKycData({ ...kycData, language })
    setCurrentStep("welcome")
  }

  const handleDocumentTypeSelect = (docType: string) => {
    setKycData({ ...kycData, documentType: docType })
    setCurrentStep("document-capture")
  }

  const handleDocumentCapture = () => {
    // Simulate AI document analysis
    setAiAssistantActive(true)
    setShowAiTip(true)

    setTimeout(() => {
      const quality = Math.random() > 0.3 ? "good" : "poor"
      setDocumentQuality(quality)

      if (quality === "good") {
        setKycData({
          ...kycData,
          documentImage: "/placeholder.svg?height=200&width=300&text=Aadhaar+Card",
          extractedData: {
            name: "RAJESH KUMAR",
            documentNumber: "XXXX XXXX 1234",
            address: "Village Rampur, District Meerut, UP",
          },
        })
        setCurrentStep("face-auth")
      } else {
        setCurrentStep("error")
      }
      setAiAssistantActive(false)
      setShowAiTip(false)
    }, 3000)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      handleDocumentCapture()
    }
  }

  const handleFaceAuth = () => {
    setTimeout(() => {
      setKycData({
        ...kycData,
        faceImage: "/placeholder.svg?height=200&width=200&text=Face+Verified",
      })
      setCurrentStep("review")
    }, 2000)
  }

  const handleSubmit = () => {
    setTimeout(() => {
      setCurrentStep("success")
    }, 1500)
  }

  const handleRetry = () => {
    setDocumentQuality(null)
    setCurrentStep("document-capture")
  }

  const toggleOfflineMode = () => {
    setIsOnline(!isOnline)
  }

  const speakText = (text: string) => {
    if (voiceEnabled && "speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = kycData.language === "hindi" ? "hi-IN" : "en-IN"
      speechSynthesis.speak(utterance)
    }
  }

  const renderLanguageSelection = () => (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <Globe className="h-12 w-12 text-primary mx-auto mb-2" />
        <CardTitle>भाषा चुनें / Choose Language</CardTitle>
        <CardDescription>Select your preferred language</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {[
          { code: "hindi", label: "हिंदी (Hindi)" },
          { code: "english", label: "English" },
          { code: "bengali", label: "বাংলা (Bengali)" },
          { code: "tamil", label: "தமிழ் (Tamil)" },
        ].map((lang) => (
          <Button
            key={lang.code}
            variant="outline"
            className="w-full h-12 text-left justify-start bg-transparent"
            onClick={() => handleLanguageSelect(lang.code)}
          >
            {lang.label}
          </Button>
        ))}
      </CardContent>
    </Card>
  )

  const renderWelcome = () => (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
        <CardTitle>सुरक्षित KYC सत्यापन</CardTitle>
        <CardDescription>Government Approved Digital Identity Verification</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span>Bank-grade security / बैंक-स्तरीय सुरक्षा</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span>Data stays in India / डेटा भारत में रहता है</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span>No permanent storage / कोई स्थायी भंडारण नहीं</span>
          </div>
        </div>

        {/* AI Trust Companion */}
        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
          <div className="flex items-start gap-2">
            <Brain className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-800 text-sm">AI Assistant</h4>
              <p className="text-xs text-blue-700">
                I'll guide you through each step and ensure your documents are processed correctly.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Button className="w-full h-12" onClick={() => setCurrentStep("document-type")}>
            <ArrowRight className="h-5 w-5 mr-2" />
            Start KYC / शुरू करें
          </Button>
          <Button variant="outline" size="sm" className="w-full bg-transparent">
            Privacy Policy / गोपनीयता नीति
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  const renderDocumentType = () => (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>दस्तावेज़ चुनें / Choose Document</CardTitle>
        <CardDescription>Select your identity document</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {[
          { type: "aadhaar", label: "Aadhaar Card", subtitle: "आधार कार्ड - Most common", icon: IdCard },
          { type: "pan", label: "PAN Card", subtitle: "पैन कार्ड - Tax ID", icon: CreditCard },
          { type: "dl", label: "Driving License", subtitle: "ड्राइविंग लाइसेंस", icon: Car },
          { type: "voter", label: "Voter ID", subtitle: "मतदाता पहचान पत्र", icon: FileText },
        ].map((doc) => (
          <Button
            key={doc.type}
            variant="outline"
            className="w-full h-16 justify-start p-4 bg-transparent"
            onClick={() => handleDocumentTypeSelect(doc.type)}
          >
            <doc.icon className="h-6 w-6 mr-3" />
            <div className="text-left">
              <div className="font-medium">{doc.label}</div>
              <div className="text-xs text-muted-foreground">{doc.subtitle}</div>
            </div>
          </Button>
        ))}

        <div className="flex gap-2 mt-6">
          <Button variant="outline" size="sm" onClick={() => setCurrentStep("welcome")}>
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  const renderDocumentCapture = () => (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <Camera className="h-12 w-12 text-primary mx-auto mb-2" />
        <CardTitle>फोटो लें / Take Photo</CardTitle>
        <CardDescription>Capture your {kycData.documentType} document</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* AI Assistant Active */}
        {aiAssistantActive && (
          <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 animate-pulse">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">AI analyzing document quality...</span>
            </div>
          </div>
        )}

        {/* Camera Preview */}
        <div className="aspect-[4/3] bg-muted rounded-lg border-2 border-dashed border-primary flex items-center justify-center relative">
          <div className="text-center">
            <Camera className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Camera Preview</p>
          </div>

          {/* AI Overlay Tips */}
          {showAiTip && (
            <div className="absolute top-2 left-2 right-2 bg-blue-600 text-white p-2 rounded text-xs">
              AI Tip: Move closer to fill the frame completely
            </div>
          )}
        </div>

        {/* Smart Tips */}
        <div className="bg-green-50 p-3 rounded-lg text-sm">
          <p className="font-medium text-green-800 mb-1">AI Smart Tips:</p>
          <ul className="text-green-700 space-y-1 text-xs">
            <li>• Ensure good lighting / अच्छी रोशनी सुनिश्चित करें</li>
            <li>• Keep document flat / दस्तावेज़ को सपाट रखें</li>
            <li>• Fill the entire frame / पूरा फ्रेम भरें</li>
          </ul>
        </div>

        <div className="flex gap-2">
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-1" />
            Upload
          </Button>
          <Button className="flex-1" onClick={handleDocumentCapture} disabled={aiAssistantActive}>
            <Camera className="h-5 w-5 mr-2" />
            {aiAssistantActive ? "Processing..." : "Capture / फोटो लें"}
          </Button>
        </div>

        <Button variant="outline" size="sm" onClick={() => setCurrentStep("document-type")}>
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </Button>
      </CardContent>
    </Card>
  )

  const renderFaceAuth = () => (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <User className="h-12 w-12 text-primary mx-auto mb-2" />
        <CardTitle>चेहरा सत्यापन / Face Verification</CardTitle>
        <CardDescription>Position your face in the circle</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Face Capture Circle */}
        <div className="flex justify-center">
          <div className="w-48 h-48 rounded-full border-4 border-primary bg-muted flex items-center justify-center relative">
            <Eye className="h-8 w-8 text-muted-foreground" />
            <div className="absolute inset-0 rounded-full border-4 border-green-500 animate-pulse opacity-50"></div>
          </div>
        </div>

        <div className="bg-green-50 p-3 rounded-lg text-center">
          <p className="font-medium text-green-800 mb-1">Look directly at camera</p>
          <p className="text-sm text-green-700">कैमरे की तरफ सीधे देखें</p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setCurrentStep("document-capture")}>
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
          <Button className="flex-1" onClick={handleFaceAuth}>
            <Eye className="h-5 w-5 mr-2" />
            Verify Face / सत्यापित करें
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  const renderReview = () => (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle>समीक्षा करें / Review Information</CardTitle>
        <CardDescription>Verify your details before submission</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-sm font-medium">Document Type</p>
            <p className="text-sm text-muted-foreground capitalize">{kycData.documentType} Card</p>
          </div>

          {kycData.extractedData && (
            <>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium">Name / नाम</p>
                <p className="text-sm text-muted-foreground">{kycData.extractedData.name}</p>
              </div>

              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium">Document Number</p>
                <p className="text-sm text-muted-foreground">{kycData.extractedData.documentNumber}</p>
              </div>
            </>
          )}

          <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span className="text-sm text-green-700">Face verification successful</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setCurrentStep("face-auth")}>
            <ArrowLeft className="h-4 w-4 mr-1" />
            Edit
          </Button>
          <Button className="flex-1" onClick={handleSubmit}>
            <CheckCircle className="h-5 w-5 mr-2" />
            Submit / जमा करें
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  const renderSuccess = () => (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <CardTitle className="text-green-700">KYC Verification Complete!</CardTitle>
        <CardDescription>
          Your documents have been successfully verified
          <br />
          आपके दस्तावेज़ सफलतापूर्वक सत्यापित हो गए हैं
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <p className="text-sm font-medium text-green-800 mb-2">Reference ID</p>
          <p className="text-lg font-mono text-green-700">KYC2024001234</p>
          <p className="text-xs text-green-600 mt-1">Save this for your records</p>
        </div>

        <div className="space-y-2">
          <Button className="w-full">
            <Download className="h-5 w-5 mr-2" />
            Download Certificate / प्रमाणपत्र डाउनलोड करें
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            <Share className="h-5 w-5 mr-2" />
            Share via WhatsApp
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  const renderError = () => (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <CardTitle className="text-red-700">Document Not Clear</CardTitle>
        <CardDescription>
          Please retake the photo with better lighting
          <br />
          कृपया बेहतर रोशनी में फोटो दोबारा लें
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-red-50 p-4 rounded-lg">
          <p className="text-sm font-medium text-red-800 mb-2">AI detected issues:</p>
          <ul className="text-sm text-red-700 space-y-1">
            <li>• Image too blurry or dark</li>
            <li>• Card not fully visible</li>
            <li>• Text not readable</li>
          </ul>
        </div>

        <div className="space-y-2">
          <Button className="w-full" onClick={handleRetry}>
            <Camera className="h-5 w-5 mr-2" />
            Retake Photo / दोबारा फोटो लें
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            <HelpCircle className="h-5 w-5 mr-2" />
            Get Help / सहायता लें
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "language":
        return renderLanguageSelection()
      case "welcome":
        return renderWelcome()
      case "document-type":
        return renderDocumentType()
      case "document-capture":
        return renderDocumentCapture()
      case "face-auth":
        return renderFaceAuth()
      case "review":
        return renderReview()
      case "success":
        return renderSuccess()
      case "error":
        return renderError()
      default:
        return renderLanguageSelection()
    }
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-foreground">Interactive KYC Prototype</h1>
          <p className="text-muted-foreground">Experience the complete KYC flow designed for rural India</p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          <Button variant={isOnline ? "default" : "outline"} size="sm" onClick={toggleOfflineMode}>
            {isOnline ? <Wifi className="h-4 w-4 mr-1" /> : <WifiOff className="h-4 w-4 mr-1" />}
            {isOnline ? "Online" : "Offline"} Mode
          </Button>
          <Button
            variant={voiceEnabled ? "default" : "outline"}
            size="sm"
            onClick={() => setVoiceEnabled(!voiceEnabled)}
          >
            {voiceEnabled ? <Volume2 className="h-4 w-4 mr-1" /> : <VolumeX className="h-4 w-4 mr-1" />}
            Voice {voiceEnabled ? "On" : "Off"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setCurrentStep("language")
              setKycData({
                language: "",
                documentType: "",
                documentImage: null,
                faceImage: null,
                extractedData: null,
              })
              setDocumentQuality(null)
            }}
          >
            Reset Demo
          </Button>
        </div>

        {/* Progress Bar */}
        {currentStep !== "language" && currentStep !== "error" && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Progress</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        )}

        {/* Offline Mode Indicator */}
        {!isOnline && (
          <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg">
            <div className="flex items-center gap-2">
              <WifiOff className="h-5 w-5 text-orange-600" />
              <div>
                <p className="font-medium text-orange-800">Working Offline</p>
                <p className="text-sm text-orange-700">Your progress is saved. We'll sync when connection returns.</p>
              </div>
            </div>
          </div>
        )}

        {/* Main Prototype */}
        <div className="flex justify-center">{renderCurrentStep()}</div>

        {/* Feature Highlights */}
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <Card className="border-green-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Brain className="h-5 w-5 text-green-600" />
                AI Document Assistant
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Real-time guidance and quality checking powered by computer vision AI
              </p>
              <Badge variant="default" className="mt-2">
                Active in Demo
              </Badge>
            </CardContent>
          </Card>

          <Card className="border-blue-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Trust Companion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                AI-powered explanations and security assurance throughout the process
              </p>
              <Badge variant="secondary" className="mt-2">
                Integrated
              </Badge>
            </CardContent>
          </Card>

          <Card className="border-purple-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <WifiOff className="h-5 w-5 text-purple-600" />
                Offline Mode
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Complete KYC workflow works without internet connection</p>
              <Badge variant="outline" className="mt-2">
                Try Toggle Above
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Demo Instructions */}
        <Card className="bg-muted">
          <CardHeader>
            <CardTitle className="text-lg">Demo Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-medium mb-2">How to Use:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>1. Select a language to begin</li>
                  <li>2. Choose Aadhaar as document type</li>
                  <li>3. Click "Capture" to simulate AI processing</li>
                  <li>4. Complete face verification</li>
                  <li>5. Review and submit</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Features to Try:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Toggle offline mode during flow</li>
                  <li>• Enable voice assistance</li>
                  <li>• Watch AI document analysis</li>
                  <li>• Experience error handling</li>
                  <li>• See bilingual interface</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
