import { WireframeContainer, WireframeButton, DocumentCard } from "@/components/wireframe-components"
import {
  Globe,
  FileText,
  Camera,
  User,
  Shield,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Upload,
  Eye,
  Smartphone,
  CreditCard,
  Award as IdCard,
  Car,
} from "lucide-react"

export default function WireframesPage() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">KYC App UX Design & Wireframes</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            User experience design optimized for rural India with focus on simplicity, trust, and accessibility
          </p>
        </div>

        {/* User Flow Overview */}
        <div className="bg-card p-6 rounded-lg border">
          <h2 className="text-2xl font-semibold mb-4">Complete User Journey Flow</h2>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full">1. Language Selection</span>
            <ArrowRight className="h-4 w-4" />
            <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full">2. Welcome & Trust</span>
            <ArrowRight className="h-4 w-4" />
            <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full">3. Document Type</span>
            <ArrowRight className="h-4 w-4" />
            <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full">4. Capture/Upload</span>
            <ArrowRight className="h-4 w-4" />
            <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full">5. Face Auth</span>
            <ArrowRight className="h-4 w-4" />
            <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full">6. Review & Submit</span>
            <ArrowRight className="h-4 w-4" />
            <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full">7. Success</span>
          </div>
        </div>

        {/* Wireframes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {/* 1. Language Selection */}
          <WireframeContainer title="भाषा चुनें / Choose Language" subtitle="Step 1 of 7">
            <div className="space-y-4">
              <div className="text-center mb-6">
                <Globe className="h-12 w-12 text-primary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Select your preferred language</p>
              </div>

              <div className="space-y-3">
                <WireframeButton variant="outline">हिंदी (Hindi)</WireframeButton>
                <WireframeButton variant="outline">English</WireframeButton>
                <WireframeButton variant="outline">বাংলা (Bengali)</WireframeButton>
                <WireframeButton variant="outline">தமிழ் (Tamil)</WireframeButton>
                <WireframeButton variant="outline">తెలుగు (Telugu)</WireframeButton>
                <WireframeButton variant="outline">ગુજરાતી (Gujarati)</WireframeButton>
              </div>

              <div className="mt-8">
                <WireframeButton variant="primary" icon={<ArrowRight className="h-5 w-5" />}>
                  Continue / आगे बढ़ें
                </WireframeButton>
              </div>
            </div>
          </WireframeContainer>

          {/* 2. Welcome & Trust Building */}
          <WireframeContainer title="सुरक्षित KYC सत्यापन" subtitle="Step 2 of 7">
            <div className="space-y-4">
              <div className="text-center mb-6">
                <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Government Approved</h3>
                <p className="text-sm text-muted-foreground">
                  Your documents are processed securely following RBI guidelines
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Bank-grade security</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Data stays in India</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>No data stored permanently</span>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <WireframeButton variant="primary" icon={<ArrowRight className="h-5 w-5" />}>
                  Start KYC / शुरू करें
                </WireframeButton>
                <WireframeButton variant="outline" size="medium">
                  Privacy Policy / गोपनीयता नीति
                </WireframeButton>
              </div>
            </div>
          </WireframeContainer>

          {/* 3. Document Type Selection */}
          <WireframeContainer title="दस्तावेज़ चुनें" subtitle="Step 3 of 7">
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground mb-4">Choose your identity document / अपना पहचान दस्तावेज़ चुनें</p>

              <div className="space-y-3">
                <DocumentCard
                  title="Aadhaar Card"
                  description="आधार कार्ड - Most common"
                  icon={<IdCard className="h-6 w-6" />}
                  selected={true}
                />
                <DocumentCard
                  title="PAN Card"
                  description="पैन कार्ड - Tax ID"
                  icon={<CreditCard className="h-6 w-6" />}
                />
                <DocumentCard title="Driving License" description="ड्राइविंग लाइसेंस" icon={<Car className="h-6 w-6" />} />
                <DocumentCard title="Voter ID" description="मतदाता पहचान पत्र" icon={<FileText className="h-6 w-6" />} />
              </div>

              <div className="mt-6 flex gap-2">
                <WireframeButton variant="outline" size="medium" icon={<ArrowLeft className="h-4 w-4" />}>
                  Back
                </WireframeButton>
                <WireframeButton variant="primary" icon={<ArrowRight className="h-5 w-5" />}>
                  Next / आगे
                </WireframeButton>
              </div>
            </div>
          </WireframeContainer>

          {/* 4. Document Capture */}
          <WireframeContainer title="फोटो लें" subtitle="Step 4 of 7">
            <div className="space-y-4">
              <div className="text-center mb-4">
                <Camera className="h-12 w-12 text-primary mx-auto mb-2" />
                <h3 className="font-semibold">Take Aadhaar Photo</h3>
                <p className="text-sm text-muted-foreground">आधार कार्ड की फोटो लें</p>
              </div>

              {/* Camera Preview Mockup */}
              <div className="aspect-[4/3] bg-muted rounded-lg border-2 border-dashed border-primary flex items-center justify-center">
                <div className="text-center">
                  <Camera className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Camera Preview</p>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg text-sm">
                <p className="font-medium text-blue-800 mb-1">Tips for best results:</p>
                <ul className="text-blue-700 space-y-1">
                  <li>• Ensure good lighting</li>
                  <li>• Keep card flat and straight</li>
                  <li>• Fill the entire frame</li>
                </ul>
              </div>

              <div className="flex gap-2">
                <WireframeButton variant="outline" size="medium" icon={<Upload className="h-4 w-4" />}>
                  Upload
                </WireframeButton>
                <WireframeButton variant="primary" icon={<Camera className="h-5 w-5" />}>
                  Capture / फोटो लें
                </WireframeButton>
              </div>
            </div>
          </WireframeContainer>

          {/* 5. Face Authentication */}
          <WireframeContainer title="चेहरा सत्यापन" subtitle="Step 5 of 7">
            <div className="space-y-4">
              <div className="text-center mb-4">
                <User className="h-12 w-12 text-primary mx-auto mb-2" />
                <h3 className="font-semibold">Face Verification</h3>
                <p className="text-sm text-muted-foreground">अपना चेहरा दिखाएं</p>
              </div>

              {/* Face Capture Preview */}
              <div className="aspect-square bg-muted rounded-full border-4 border-primary mx-auto w-48 flex items-center justify-center">
                <div className="text-center">
                  <Eye className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Face Preview</p>
                </div>
              </div>

              <div className="bg-green-50 p-3 rounded-lg text-sm text-center">
                <p className="font-medium text-green-800 mb-1">Position your face in the circle</p>
                <p className="text-green-700">Look directly at camera / कैमरे की तरफ देखें</p>
              </div>

              <div className="flex gap-2">
                <WireframeButton variant="outline" size="medium" icon={<ArrowLeft className="h-4 w-4" />}>
                  Back
                </WireframeButton>
                <WireframeButton variant="primary" icon={<Camera className="h-5 w-5" />}>
                  Verify / सत्यापित करें
                </WireframeButton>
              </div>
            </div>
          </WireframeContainer>

          {/* 6. Review & Submit */}
          <WireframeContainer title="समीक्षा करें" subtitle="Step 6 of 7">
            <div className="space-y-4">
              <h3 className="font-semibold text-center mb-4">Review Your Information</h3>

              <div className="space-y-3">
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">Document Type</p>
                  <p className="text-sm text-muted-foreground">Aadhaar Card</p>
                </div>

                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">Name / नाम</p>
                  <p className="text-sm text-muted-foreground">RAJESH KUMAR</p>
                </div>

                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">Aadhaar Number</p>
                  <p className="text-sm text-muted-foreground">XXXX XXXX 1234</p>
                </div>

                <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-700">Face verification successful</span>
                </div>
              </div>

              <div className="flex gap-2 mt-6">
                <WireframeButton variant="outline" size="medium" icon={<ArrowLeft className="h-4 w-4" />}>
                  Edit
                </WireframeButton>
                <WireframeButton variant="primary" icon={<CheckCircle className="h-5 w-5" />}>
                  Submit / जमा करें
                </WireframeButton>
              </div>
            </div>
          </WireframeContainer>

          {/* 7. Success State */}
          <WireframeContainer title="सफल!" subtitle="Completed" status="success">
            <div className="space-y-4 text-center">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold text-lg text-green-700">KYC Verification Complete!</h3>
              <p className="text-sm text-muted-foreground">
                Your documents have been successfully verified
                <br />
                आपके दस्तावेज़ सफलतापूर्वक सत्यापित हो गए हैं
              </p>

              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm font-medium text-green-800 mb-2">Reference ID</p>
                <p className="text-lg font-mono text-green-700">KYC2024001234</p>
                <p className="text-xs text-green-600 mt-1">Save this for your records</p>
              </div>

              <div className="space-y-2 mt-6">
                <WireframeButton variant="primary">Download Certificate / प्रमाणपत्र डाउनलोड करें</WireframeButton>
                <WireframeButton variant="outline" size="medium">
                  Share via WhatsApp
                </WireframeButton>
              </div>
            </div>
          </WireframeContainer>

          {/* 8. Error State */}
          <WireframeContainer title="त्रुटि" subtitle="Error Occurred" status="error">
            <div className="space-y-4 text-center">
              <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h3 className="font-semibold text-lg text-red-700">Document Not Clear</h3>
              <p className="text-sm text-muted-foreground">
                Please retake the photo with better lighting
                <br />
                कृपया बेहतर रोशनी में फोटो दोबारा लें
              </p>

              <div className="bg-red-50 p-4 rounded-lg text-left">
                <p className="text-sm font-medium text-red-800 mb-2">Common Issues:</p>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>• Image too blurry or dark</li>
                  <li>• Card not fully visible</li>
                  <li>• Text not readable</li>
                </ul>
              </div>

              <div className="space-y-2 mt-6">
                <WireframeButton variant="primary" icon={<Camera className="h-5 w-5" />}>
                  Retake Photo / दोबारा फोटो लें
                </WireframeButton>
                <WireframeButton variant="outline" size="medium">
                  Get Help / सहायता लें
                </WireframeButton>
              </div>
            </div>
          </WireframeContainer>

          {/* 9. Offline Mode */}
          <WireframeContainer title="ऑफ़लाइन मोड" subtitle="No Internet Connection" status="offline">
            <div className="space-y-4 text-center">
              <div className="h-16 w-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="font-semibold text-lg text-orange-700">Working Offline</h3>
              <p className="text-sm text-muted-foreground">
                Your progress is saved. We'll sync when connection returns.
                <br />
                आपकी प्रगति सुरक्षित है। कनेक्शन वापस आने पर सिंक हो जाएगी।
              </p>

              <div className="bg-orange-50 p-4 rounded-lg text-left">
                <p className="text-sm font-medium text-orange-800 mb-2">You can still:</p>
                <ul className="text-sm text-orange-700 space-y-1">
                  <li>• Take document photos</li>
                  <li>• Complete face verification</li>
                  <li>• Review information</li>
                </ul>
              </div>

              <div className="space-y-2 mt-6">
                <WireframeButton variant="primary">Continue Offline / ऑफ़लाइन जारी रखें</WireframeButton>
                <WireframeButton variant="outline" size="medium">
                  Retry Connection / कनेक्शन पुनः प्रयास करें
                </WireframeButton>
              </div>
            </div>
          </WireframeContainer>
        </div>

        {/* Design Principles */}
        <div className="bg-card p-6 rounded-lg border">
          <h2 className="text-2xl font-semibold mb-4">Key UX Design Principles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h3 className="font-semibold text-primary">Large Touch Targets</h3>
              <p className="text-sm text-muted-foreground">
                Minimum 44px height buttons for easy tapping on small screens with varying finger sizes
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-primary">Bilingual Interface</h3>
              <p className="text-sm text-muted-foreground">
                All critical text shown in both English and Hindi/regional language for better comprehension
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-primary">Progressive Disclosure</h3>
              <p className="text-sm text-muted-foreground">
                One task per screen with clear progress indicators to reduce cognitive load
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-primary">Visual Feedback</h3>
              <p className="text-sm text-muted-foreground">
                Immediate visual confirmation for all actions with success/error states clearly indicated
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-primary">Offline-First Design</h3>
              <p className="text-sm text-muted-foreground">
                Core functionality works without internet, with clear offline mode indicators
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-primary">Trust Building</h3>
              <p className="text-sm text-muted-foreground">
                Government logos, security badges, and clear privacy information to build user confidence
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
