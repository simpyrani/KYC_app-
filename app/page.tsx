import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Users,
  Smartphone,
  Brain,
  Shield,
  TrendingUp,
  Zap,
  CheckCircle,
  Mic,
  Target,
  Award,
  BarChart3,
  Download,
  Play,
  FileText,
  Lightbulb,
  Cog,
  Activity,
} from "lucide-react"

export default function FinalPresentation() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <Badge variant="outline" className="text-sm px-4 py-2">
              Product Design Challenge Solution
            </Badge>
            <h1 className="text-5xl font-bold text-foreground">Lightweight KYC App for Bharat</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A comprehensive digital onboarding solution designed specifically for rural and semi-urban India,
              featuring AI-powered assistance, offline capabilities, and trust-building innovations.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/prototype">
              <Button size="lg" className="h-12 px-8">
                <Play className="h-5 w-5 mr-2" />
                Try Interactive Demo
              </Button>
            </Link>
            <Link href="#solution-overview">
              <Button variant="outline" size="lg" className="h-12 px-8 bg-transparent">
                <FileText className="h-5 w-5 mr-2" />
                View Full Solution
              </Button>
            </Link>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12">
            <div className="text-center p-4 bg-background/50 rounded-lg border">
              <div className="text-2xl font-bold text-primary">85%</div>
              <div className="text-sm text-muted-foreground">Target Success Rate</div>
            </div>
            <div className="text-center p-4 bg-background/50 rounded-lg border">
              <div className="text-2xl font-bold text-secondary">8 min</div>
              <div className="text-sm text-muted-foreground">Completion Time</div>
            </div>
            <div className="text-center p-4 bg-background/50 rounded-lg border">
              <div className="text-2xl font-bold text-accent">≤15MB</div>
              <div className="text-sm text-muted-foreground">SDK Size</div>
            </div>
            <div className="text-center p-4 bg-background/50 rounded-lg border">
              <div className="text-2xl font-bold text-green-600">100%</div>
              <div className="text-sm text-muted-foreground">Offline Capable</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 px-4 bg-muted/30" id="problem">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">The Challenge</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Building a KYC solution for rural India with unique constraints and requirements
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Smartphone className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Technical Constraints</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Low-end smartphones (2-4GB RAM)</li>
                  <li>• Limited storage (32-64GB)</li>
                  <li>• Poor network connectivity (2G/3G)</li>
                  <li>• Older Android versions</li>
                  <li>• Battery optimization needs</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-secondary mb-2" />
                <CardTitle>User Challenges</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Low digital literacy levels</li>
                  <li>• Language barriers</li>
                  <li>• Trust and privacy concerns</li>
                  <li>• First-time KYC experience</li>
                  <li>• Need for guidance and support</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-accent mb-2" />
                <CardTitle>Compliance Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• RBI KYC guidelines</li>
                  <li>• Digital Personal Data Protection Act</li>
                  <li>• Aadhaar Act compliance</li>
                  <li>• Bank-grade security standards</li>
                  <li>• Audit and monitoring needs</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Overview */}
      <section className="py-16 px-4" id="solution-overview">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Solution Approach</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              A systematic, user-centered design process addressing every aspect of the challenge
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/page">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-primary/20">
                <CardHeader>
                  <Users className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="flex items-center justify-between">
                    Research & Analysis
                    <Badge variant="default">Completed</Badge>
                  </CardTitle>
                  <CardDescription>Deep user research and constraint analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• User personas for rural India</li>
                    <li>• Technical constraint mapping</li>
                    <li>• Competitive analysis</li>
                    <li>• Regulatory requirements</li>
                  </ul>
                </CardContent>
              </Card>
            </Link>

            <Link href="/wireframes">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-primary/20">
                <CardHeader>
                  <Lightbulb className="h-8 w-8 text-secondary mb-2" />
                  <CardTitle className="flex items-center justify-between">
                    UX Design & Wireframes
                    <Badge variant="default">Completed</Badge>
                  </CardTitle>
                  <CardDescription>User-centered design for low digital literacy</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Complete user journey wireframes</li>
                    <li>• Bilingual interface design</li>
                    <li>• Accessibility optimizations</li>
                    <li>• Error handling flows</li>
                  </ul>
                </CardContent>
              </Card>
            </Link>

            <Link href="/features">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-primary/20">
                <CardHeader>
                  <Brain className="h-8 w-8 text-accent mb-2" />
                  <CardTitle className="flex items-center justify-between">
                    AI-Powered Features
                    <Badge variant="default">Completed</Badge>
                  </CardTitle>
                  <CardDescription>LLM innovations for trust and ease of use</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• AI Document Assistant</li>
                    <li>• Voice-First Navigation</li>
                    <li>• Smart Trust Companion</li>
                    <li>• Feature prioritization matrix</li>
                  </ul>
                </CardContent>
              </Card>
            </Link>

            <Link href="/architecture">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-primary/20">
                <CardHeader>
                  <Cog className="h-8 w-8 text-purple-600 mb-2" />
                  <CardTitle className="flex items-center justify-between">
                    Technical Architecture
                    <Badge variant="default">Completed</Badge>
                  </CardTitle>
                  <CardDescription>Optimized for low-end devices and poor connectivity</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• SDK size optimization (≤15MB)</li>
                    <li>• Offline-first architecture</li>
                    <li>• On-device vs server processing</li>
                    <li>• Integration patterns</li>
                  </ul>
                </CardContent>
              </Card>
            </Link>

            <Link href="/metrics-security">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-primary/20">
                <CardHeader>
                  <Activity className="h-8 w-8 text-green-600 mb-2" />
                  <CardTitle className="flex items-center justify-between">
                    Metrics & Security
                    <Badge variant="default">Completed</Badge>
                  </CardTitle>
                  <CardDescription>Success measurement and comprehensive security</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• KPI framework and targets</li>
                    <li>• Multi-layered security design</li>
                    <li>• Risk assessment and mitigation</li>
                    <li>• Compliance monitoring</li>
                  </ul>
                </CardContent>
              </Card>
            </Link>

            <Link href="/prototype">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-primary/20">
                <CardHeader>
                  <Zap className="h-8 w-8 text-orange-600 mb-2" />
                  <CardTitle className="flex items-center justify-between">
                    Interactive Prototype
                    <Badge variant="default">Completed</Badge>
                  </CardTitle>
                  <CardDescription>Fully functional demonstration of the solution</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Complete KYC flow simulation</li>
                    <li>• AI features demonstration</li>
                    <li>• Offline mode testing</li>
                    <li>• Error handling showcase</li>
                  </ul>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Innovations */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Key Innovations</h2>
            <p className="text-lg text-muted-foreground">
              Three breakthrough LLM-powered features that transform the KYC experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <Brain className="h-12 w-12 text-primary mb-4" />
                <CardTitle>AI Document Assistant</CardTitle>
                <CardDescription>Real-time guidance for perfect document capture</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Smart framing with overlay hints</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Pre-capture quality prediction</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Instant feedback and suggestions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Regional language OCR enhancement</span>
                  </div>
                </div>
                <Badge variant="default" className="mt-4">
                  High Impact, Medium Effort
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/20">
              <CardHeader>
                <Mic className="h-12 w-12 text-secondary mb-4" />
                <CardTitle>Voice-First Navigation</CardTitle>
                <CardDescription>Hands-free KYC for accessibility</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Voice commands in local languages</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Audio instructions with regional accents</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Voice verification cross-check</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Complete accessibility mode</span>
                  </div>
                </div>
                <Badge variant="secondary" className="mt-4">
                  High Impact, High Effort
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardHeader>
                <Shield className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Smart Trust Companion</CardTitle>
                <CardDescription>AI-powered transparency and trust building</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Process explanation in simple terms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Real-time security assurance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Instant doubt resolution</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Progress transparency</span>
                  </div>
                </div>
                <Badge variant="outline" className="mt-4">
                  High Impact, Low Effort
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Implementation Roadmap */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Implementation Roadmap</h2>
            <p className="text-lg text-muted-foreground">
              Strategic 8-month development plan with measurable milestones
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-lg text-green-700">Phase 1: Quick Wins</CardTitle>
                <CardDescription>Month 1-2 • Foundation & Trust</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Smart Trust Companion</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Contextual Help System</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Basic Auto Enhancement</span>
                  </div>
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <p className="text-xs text-green-700">
                      <strong>Goal:</strong> Build user trust, reduce support queries by 40%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg text-blue-700">Phase 2: Core Features</CardTitle>
                <CardDescription>Month 3-5 • AI Enhancement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Brain className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">AI Document Assistant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Brain className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Smart Retry Logic</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Brain className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Regional OCR Enhancement</span>
                  </div>
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs text-blue-700">
                      <strong>Goal:</strong> Improve success rate from 65% to 85%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200">
              <CardHeader>
                <CardTitle className="text-lg text-purple-700">Phase 3: Advanced</CardTitle>
                <CardDescription>Month 6-8 • Voice & Scale</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Mic className="h-4 w-4 text-purple-600" />
                    <span className="text-sm">Voice-First Navigation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mic className="h-4 w-4 text-purple-600" />
                    <span className="text-sm">Advanced Voice Commands</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mic className="h-4 w-4 text-purple-600" />
                    <span className="text-sm">Family Assistance Mode</span>
                  </div>
                  <div className="mt-4 p-3 bg-purple-50 rounded-lg">
                    <p className="text-xs text-purple-700">
                      <strong>Goal:</strong> Achieve 95% success rate, expand to elderly users
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Expected Impact */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Expected Impact</h2>
            <p className="text-lg text-muted-foreground">
              Measurable improvements in user experience and business outcomes
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-background rounded-lg border">
              <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-green-700">85%</div>
              <div className="text-sm text-green-600 font-medium">Success Rate</div>
              <div className="text-xs text-muted-foreground mt-1">Up from 65% baseline</div>
            </div>
            <div className="text-center p-6 bg-background rounded-lg border">
              <BarChart3 className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-blue-700">40%</div>
              <div className="text-sm text-blue-600 font-medium">Reduced Support</div>
              <div className="text-xs text-muted-foreground mt-1">Fewer help requests</div>
            </div>
            <div className="text-center p-6 bg-background rounded-lg border">
              <Zap className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-purple-700">60%</div>
              <div className="text-sm text-purple-600 font-medium">Faster Completion</div>
              <div className="text-xs text-muted-foreground mt-1">Average time reduction</div>
            </div>
            <div className="text-center p-6 bg-background rounded-lg border">
              <Award className="h-8 w-8 text-orange-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-orange-700">90%</div>
              <div className="text-sm text-orange-600 font-medium">User Satisfaction</div>
              <div className="text-xs text-muted-foreground mt-1">Trust and ease ratings</div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-bold">Solution Summary</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our comprehensive KYC solution addresses the unique challenges of rural India through user-centered design,
            AI-powered innovations, and robust technical architecture. By focusing on trust, simplicity, and
            accessibility, we've created a solution that can achieve 85% success rates while maintaining bank-grade
            security and compliance.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  Key Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Comprehensive user research and persona development</li>
                  <li>• Complete UX design with accessibility focus</li>
                  <li>• Three innovative LLM-powered features</li>
                  <li>• Optimized technical architecture (≤15MB SDK)</li>
                  <li>• Robust security and compliance framework</li>
                  <li>• Functional interactive prototype</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-6 w-6 text-primary" />
                  Business Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• 85% success rate (up from 65% baseline)</li>
                  <li>• 8-minute average completion time</li>
                  <li>• 40% reduction in support requests</li>
                  <li>• 90% user satisfaction target</li>
                  <li>• Scalable to millions of rural users</li>
                  <li>• Government compliance and security</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href="/prototype">
              <Button size="lg" className="h-12 px-8">
                <Play className="h-5 w-5 mr-2" />
                Experience the Prototype
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-12 px-8 bg-transparent">
              <Download className="h-5 w-5 mr-2" />
              Download Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            Designed for rural India • Built with accessibility in mind • Powered by AI innovation
          </p>
        </div>
      </footer>
    </div>
  )
}
