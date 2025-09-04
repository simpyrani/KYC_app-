import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  Mic,
  Camera,
  MessageCircle,
  Shield,
  Zap,
  Target,
  Users,
  TrendingUp,
  CheckCircle,
  Star,
} from "lucide-react"

export default function FeatureInnovationPage() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">Feature Innovation & Prioritization</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            LLM-powered innovative features designed to improve trust, ease of use, and success rates for rural India
            users
          </p>
        </div>

        {/* Core Innovative Features */}
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-center mb-8">🚀 Core LLM-Powered Innovations</h2>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Feature 1: AI Document Assistant */}
            <Card className="border-2 border-primary">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Brain className="h-6 w-6 text-primary" />
                  <CardTitle>AI Document Assistant</CardTitle>
                </div>
                <CardDescription>Real-time guidance for perfect document capture</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">Key Capabilities:</h4>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Smart Framing:</strong> AI guides users to position documents correctly with real-time
                        overlay hints
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Quality Prediction:</strong> Pre-capture analysis warns about blur, lighting, or
                        orientation issues
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Instant Feedback:</strong> Post-capture AI validation with specific improvement
                        suggestions
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Regional OCR:</strong> Enhanced text extraction for Hindi/regional language documents
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <h5 className="font-medium text-blue-800 mb-1">LLM Integration:</h5>
                  <p className="text-sm text-blue-700">
                    Uses vision-language models to provide contextual, conversational guidance in user's preferred
                    language
                  </p>
                </div>

                <div className="flex gap-2">
                  <Badge variant="default">High Impact</Badge>
                  <Badge variant="secondary">Medium Effort</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Feature 2: Voice-First Navigation */}
            <Card className="border-2 border-secondary">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Mic className="h-6 w-6 text-secondary" />
                  <CardTitle>Voice-First Navigation</CardTitle>
                </div>
                <CardDescription>Hands-free KYC for low digital literacy users</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">Key Capabilities:</h4>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Voice Commands:</strong> "Take photo", "Next step", "Read this to me" in local languages
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Audio Instructions:</strong> Step-by-step voice guidance with regional accent support
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Voice Verification:</strong> Speak name/details for cross-verification with documents
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Accessibility Mode:</strong> Complete KYC flow navigable entirely through voice
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-orange-50 p-3 rounded-lg">
                  <h5 className="font-medium text-orange-800 mb-1">LLM Integration:</h5>
                  <p className="text-sm text-orange-700">
                    Conversational AI understands context, handles errors gracefully, and provides natural language
                    responses
                  </p>
                </div>

                <div className="flex gap-2">
                  <Badge variant="default">High Impact</Badge>
                  <Badge variant="destructive">High Effort</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Feature 3: Smart Trust Companion */}
            <Card className="border-2 border-accent">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Shield className="h-6 w-6 text-accent" />
                  <CardTitle>Smart Trust Companion</CardTitle>
                </div>
                <CardDescription>AI-powered trust building and transparency</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">Key Capabilities:</h4>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Process Explanation:</strong> AI explains each step in simple terms with analogies
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Security Assurance:</strong> Real-time explanations of how data is protected
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Doubt Resolution:</strong> Instant answers to common concerns and questions
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        <strong>Progress Transparency:</strong> Clear explanations of what happens next and why
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-green-50 p-3 rounded-lg">
                  <h5 className="font-medium text-green-800 mb-1">LLM Integration:</h5>
                  <p className="text-sm text-green-700">
                    Contextual AI assistant that builds trust through education, using culturally appropriate
                    explanations
                  </p>
                </div>

                <div className="flex gap-2">
                  <Badge variant="default">High Impact</Badge>
                  <Badge variant="secondary">Low Effort</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Features */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Additional Smart Features</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-500" />
                  Smart Retry
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  AI learns from failed attempts and provides personalized guidance for successful completion
                </p>
                <Badge variant="outline" className="text-xs">
                  Medium Priority
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-blue-500" />
                  Contextual Help
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  LLM-powered help system that understands user context and provides relevant assistance
                </p>
                <Badge variant="outline" className="text-xs">
                  High Priority
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Camera className="h-5 w-5 text-purple-500" />
                  Auto Enhancement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  AI automatically improves document photos - brightness, contrast, perspective correction
                </p>
                <Badge variant="outline" className="text-xs">
                  Medium Priority
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-500" />
                  Family Mode
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Guided mode where family members can help elderly users complete KYC with voice assistance
                </p>
                <Badge variant="outline" className="text-xs">
                  Low Priority
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Prioritization Matrix */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-6 w-6 text-primary" />
              Feature Prioritization Matrix
            </CardTitle>
            <CardDescription>Impact vs Effort analysis for strategic development planning</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Matrix Visual */}
              <div className="relative bg-muted p-6 rounded-lg">
                <div className="grid grid-cols-3 grid-rows-3 gap-2 h-80">
                  {/* High Impact, Low Effort - Quick Wins */}
                  <div className="col-start-1 row-start-1 bg-green-100 border-2 border-green-300 rounded-lg p-3 flex flex-col justify-center items-center">
                    <div className="text-center">
                      <div className="font-semibold text-green-800 text-sm mb-2">QUICK WINS</div>
                      <div className="space-y-1">
                        <div className="bg-green-200 px-2 py-1 rounded text-xs">Smart Trust Companion</div>
                        <div className="bg-green-200 px-2 py-1 rounded text-xs">Contextual Help</div>
                      </div>
                    </div>
                  </div>

                  {/* High Impact, Medium Effort */}
                  <div className="col-start-2 row-start-1 bg-blue-100 border-2 border-blue-300 rounded-lg p-3 flex flex-col justify-center items-center">
                    <div className="text-center">
                      <div className="font-semibold text-blue-800 text-sm mb-2">HIGH PRIORITY</div>
                      <div className="space-y-1">
                        <div className="bg-blue-200 px-2 py-1 rounded text-xs">AI Document Assistant</div>
                        <div className="bg-blue-200 px-2 py-1 rounded text-xs">Smart Retry</div>
                      </div>
                    </div>
                  </div>

                  {/* High Impact, High Effort */}
                  <div className="col-start-3 row-start-1 bg-yellow-100 border-2 border-yellow-300 rounded-lg p-3 flex flex-col justify-center items-center">
                    <div className="text-center">
                      <div className="font-semibold text-yellow-800 text-sm mb-2">MAJOR PROJECTS</div>
                      <div className="space-y-1">
                        <div className="bg-yellow-200 px-2 py-1 rounded text-xs">Voice-First Navigation</div>
                      </div>
                    </div>
                  </div>

                  {/* Medium Impact, Low Effort */}
                  <div className="col-start-1 row-start-2 bg-green-50 border border-green-200 rounded-lg p-3 flex flex-col justify-center items-center">
                    <div className="text-center">
                      <div className="font-semibold text-green-700 text-sm mb-2">FILL-INS</div>
                      <div className="space-y-1">
                        <div className="bg-green-100 px-2 py-1 rounded text-xs">Auto Enhancement</div>
                      </div>
                    </div>
                  </div>

                  {/* Medium Impact, Medium Effort */}
                  <div className="col-start-2 row-start-2 bg-gray-100 border border-gray-300 rounded-lg p-3 flex flex-col justify-center items-center">
                    <div className="text-center">
                      <div className="font-semibold text-gray-700 text-sm">CONSIDER</div>
                    </div>
                  </div>

                  {/* Low Priority Areas */}
                  <div className="col-start-1 row-start-3 bg-red-50 border border-red-200 rounded-lg p-3 flex flex-col justify-center items-center">
                    <div className="text-center">
                      <div className="font-semibold text-red-700 text-sm mb-2">LOW PRIORITY</div>
                      <div className="space-y-1">
                        <div className="bg-red-100 px-2 py-1 rounded text-xs">Family Mode</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Axis Labels */}
                <div className="absolute -left-4 top-1/2 transform -rotate-90 text-sm font-medium text-muted-foreground">
                  IMPACT
                </div>
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-sm font-medium text-muted-foreground">
                  EFFORT
                </div>
                <div className="absolute top-2 left-2 text-xs text-muted-foreground">High</div>
                <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">High</div>
              </div>

              {/* Implementation Roadmap */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Recommended Implementation Roadmap</h3>

                <div className="grid md:grid-cols-3 gap-4">
                  <Card className="border-green-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-green-700">Phase 1: Quick Wins (Month 1-2)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-green-500" />
                          Smart Trust Companion
                        </li>
                        <li className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-green-500" />
                          Contextual Help System
                        </li>
                        <li className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-green-500" />
                          Basic Auto Enhancement
                        </li>
                      </ul>
                      <div className="mt-3 text-xs text-green-600">
                        <strong>Goal:</strong> Build user trust and reduce support queries by 40%
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-blue-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-blue-700">Phase 2: Core Features (Month 3-5)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-blue-500" />
                          AI Document Assistant
                        </li>
                        <li className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-blue-500" />
                          Smart Retry Logic
                        </li>
                        <li className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-blue-500" />
                          Regional OCR Enhancement
                        </li>
                      </ul>
                      <div className="mt-3 text-xs text-blue-600">
                        <strong>Goal:</strong> Improve success rate from 65% to 85%
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-yellow-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-yellow-700">Phase 3: Advanced (Month 6-8)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          Voice-First Navigation
                        </li>
                        <li className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          Advanced Voice Commands
                        </li>
                        <li className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          Family Mode (if needed)
                        </li>
                      </ul>
                      <div className="mt-3 text-xs text-yellow-600">
                        <strong>Goal:</strong> Achieve 95% success rate and expand to elderly users
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Success Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              Expected Impact Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-700">85%</div>
                <div className="text-sm text-green-600">Success Rate</div>
                <div className="text-xs text-muted-foreground mt-1">Up from 65% baseline</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-700">40%</div>
                <div className="text-sm text-blue-600">Reduced Support</div>
                <div className="text-xs text-muted-foreground mt-1">Fewer help requests</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-700">60%</div>
                <div className="text-sm text-purple-600">Faster Completion</div>
                <div className="text-xs text-muted-foreground mt-1">Average time reduction</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-700">90%</div>
                <div className="text-sm text-orange-600">User Satisfaction</div>
                <div className="text-xs text-muted-foreground mt-1">Trust and ease ratings</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
