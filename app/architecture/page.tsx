import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Smartphone,
  Server,
  Wifi,
  WifiOff,
  Database,
  Zap,
  Download,
  Upload,
  Cpu,
  HardDrive,
  Battery,
  Network,
  Cloud,
  Camera,
  FileText,
  ArrowRight,
  ArrowDown,
  CheckCircle,
  AlertTriangle,
} from "lucide-react"

export default function TechnicalArchitecturePage() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">Technical Architecture Design</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Optimized architecture for low-end devices, poor connectivity, and offline-first experience in rural India
          </p>
        </div>

        {/* System Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Network className="h-6 w-6 text-primary" />
              System Architecture Overview
            </CardTitle>
            <CardDescription>High-level architecture optimized for rural India constraints</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Architecture Diagram */}
              <div className="bg-muted p-6 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Client Layer */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-center text-primary">Client Layer</h3>
                    <div className="space-y-3">
                      <div className="bg-background p-3 rounded border">
                        <div className="flex items-center gap-2 mb-2">
                          <Smartphone className="h-4 w-4" />
                          <span className="font-medium">Mobile SDK</span>
                        </div>
                        <ul className="text-xs space-y-1">
                          <li>• Offline-first design</li>
                          <li>• Local caching</li>
                          <li>• Progressive sync</li>
                        </ul>
                      </div>
                      <div className="bg-background p-3 rounded border">
                        <div className="flex items-center gap-2 mb-2">
                          <Camera className="h-4 w-4" />
                          <span className="font-medium">On-Device Processing</span>
                        </div>
                        <ul className="text-xs space-y-1">
                          <li>• Image preprocessing</li>
                          <li>• Basic OCR</li>
                          <li>• Quality validation</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Edge Layer */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-center text-secondary">Edge Layer</h3>
                    <div className="space-y-3">
                      <div className="bg-background p-3 rounded border">
                        <div className="flex items-center gap-2 mb-2">
                          <Cloud className="h-4 w-4" />
                          <span className="font-medium">Regional CDN</span>
                        </div>
                        <ul className="text-xs space-y-1">
                          <li>• Model distribution</li>
                          <li>• Asset caching</li>
                          <li>• Load balancing</li>
                        </ul>
                      </div>
                      <div className="bg-background p-3 rounded border">
                        <div className="flex items-center gap-2 mb-2">
                          <Zap className="h-4 w-4" />
                          <span className="font-medium">Edge Computing</span>
                        </div>
                        <ul className="text-xs space-y-1">
                          <li>• Lightweight AI models</li>
                          <li>• Quick validation</li>
                          <li>• Retry logic</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Server Layer */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-center text-accent">Server Layer</h3>
                    <div className="space-y-3">
                      <div className="bg-background p-3 rounded border">
                        <div className="flex items-center gap-2 mb-2">
                          <Server className="h-4 w-4" />
                          <span className="font-medium">Core Services</span>
                        </div>
                        <ul className="text-xs space-y-1">
                          <li>• Advanced AI processing</li>
                          <li>• Government APIs</li>
                          <li>• Final validation</li>
                        </ul>
                      </div>
                      <div className="bg-background p-3 rounded border">
                        <div className="flex items-center gap-2 mb-2">
                          <Database className="h-4 w-4" />
                          <span className="font-medium">Data Layer</span>
                        </div>
                        <ul className="text-xs space-y-1">
                          <li>• Encrypted storage</li>
                          <li>• Audit trails</li>
                          <li>• Compliance logs</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Data Flow */}
                <div className="mt-6 flex items-center justify-center gap-4 text-sm">
                  <span>Client</span>
                  <ArrowRight className="h-4 w-4" />
                  <span>Edge</span>
                  <ArrowRight className="h-4 w-4" />
                  <span>Server</span>
                  <ArrowDown className="h-4 w-4" />
                  <span>Response</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SDK Optimization */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-6 w-6 text-primary" />
              SDK Size Optimization Strategy
            </CardTitle>
            <CardDescription>Minimizing footprint for low-end devices with limited storage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Core Optimization Techniques</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Modular Architecture</h4>
                      <p className="text-sm text-muted-foreground">
                        Load only required modules: Document capture (2MB), Face auth (3MB), OCR (1.5MB)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Dynamic Loading</h4>
                      <p className="text-sm text-muted-foreground">
                        Download AI models on-demand based on document type and device capability
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Code Splitting</h4>
                      <p className="text-sm text-muted-foreground">
                        Separate core SDK (5MB) from optional features (voice: 2MB, advanced AI: 4MB)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-orange-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Asset Compression</h4>
                      <p className="text-sm text-muted-foreground">
                        WebP images, compressed models, minified code - 60% size reduction
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">SDK Size Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 bg-muted rounded">
                    <span className="text-sm">Core SDK (Essential)</span>
                    <Badge variant="default">5.2 MB</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-muted rounded">
                    <span className="text-sm">Document Processing</span>
                    <Badge variant="secondary">2.1 MB</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-muted rounded">
                    <span className="text-sm">Face Authentication</span>
                    <Badge variant="secondary">2.8 MB</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-muted rounded">
                    <span className="text-sm">Voice Features (Optional)</span>
                    <Badge variant="outline">1.9 MB</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-muted rounded">
                    <span className="text-sm">Advanced AI (Optional)</span>
                    <Badge variant="outline">3.5 MB</Badge>
                  </div>
                  <div className="border-t pt-2 mt-3">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Total (Basic)</span>
                      <Badge variant="default">10.1 MB</Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>Total (Full Featured)</span>
                      <Badge variant="outline">15.5 MB</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Processing Trade-offs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="h-6 w-6 text-primary" />
              On-Device vs Server-Side Processing Trade-offs
            </CardTitle>
            <CardDescription>Strategic decisions for optimal performance and user experience</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* On-Device Processing */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Smartphone className="h-5 w-5 text-green-500" />
                    On-Device Processing
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium text-green-700 mb-2">Image Preprocessing</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Basic quality checks (blur, brightness)</li>
                        <li>• Image compression and resizing</li>
                        <li>• Perspective correction</li>
                        <li>• Privacy-first (no raw image upload)</li>
                      </ul>
                      <Badge variant="default" className="mt-2">
                        Always On-Device
                      </Badge>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium text-blue-700 mb-2">Basic OCR</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Text detection and extraction</li>
                        <li>• Format validation (Aadhaar pattern)</li>
                        <li>• Confidence scoring</li>
                        <li>• Offline capability</li>
                      </ul>
                      <Badge variant="secondary" className="mt-2">
                        Hybrid Approach
                      </Badge>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium text-orange-700 mb-2">Face Detection</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Face boundary detection</li>
                        <li>• Basic liveness (blink detection)</li>
                        <li>• Pose validation</li>
                        <li>• Real-time feedback</li>
                      </ul>
                      <Badge variant="secondary" className="mt-2">
                        Hybrid Approach
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Server-Side Processing */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Server className="h-5 w-5 text-blue-500" />
                    Server-Side Processing
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium text-purple-700 mb-2">Advanced OCR</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Complex text extraction</li>
                        <li>• Multi-language support</li>
                        <li>• Damaged document recovery</li>
                        <li>• Government database validation</li>
                      </ul>
                      <Badge variant="outline" className="mt-2">
                        Server Only
                      </Badge>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium text-red-700 mb-2">Face Matching</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Deep learning face comparison</li>
                        <li>• Advanced liveness detection</li>
                        <li>• Spoof detection</li>
                        <li>• Compliance logging</li>
                      </ul>
                      <Badge variant="outline" className="mt-2">
                        Server Only
                      </Badge>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="font-medium text-green-700 mb-2">Final Validation</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Cross-reference checks</li>
                        <li>• Fraud detection</li>
                        <li>• Compliance verification</li>
                        <li>• Audit trail generation</li>
                      </ul>
                      <Badge variant="outline" className="mt-2">
                        Server Only
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decision Matrix */}
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-semibold mb-3">Processing Decision Matrix</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Feature</th>
                        <th className="text-center p-2">Privacy</th>
                        <th className="text-center p-2">Offline</th>
                        <th className="text-center p-2">Accuracy</th>
                        <th className="text-center p-2">Performance</th>
                        <th className="text-center p-2">Decision</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="p-2">Image Preprocessing</td>
                        <td className="text-center p-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <Badge variant="default" className="text-xs">
                            On-Device
                          </Badge>
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-2">Basic OCR</td>
                        <td className="text-center p-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <AlertTriangle className="h-4 w-4 text-yellow-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <Badge variant="secondary" className="text-xs">
                            Hybrid
                          </Badge>
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-2">Face Matching</td>
                        <td className="text-center p-2">
                          <AlertTriangle className="h-4 w-4 text-yellow-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <AlertTriangle className="h-4 w-4 text-red-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <AlertTriangle className="h-4 w-4 text-yellow-500 mx-auto" />
                        </td>
                        <td className="text-center p-2">
                          <Badge variant="outline" className="text-xs">
                            Server
                          </Badge>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Network Resilience */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="h-6 w-6 text-primary" />
              Network Resilience & Offline Architecture
            </CardTitle>
            <CardDescription>Handling poor connectivity and ensuring seamless offline experience</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Offline Strategy */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <WifiOff className="h-5 w-5 text-orange-500" />
                    Offline-First Strategy
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <h4 className="font-medium text-orange-800 mb-2">Core Offline Capabilities</h4>
                      <ul className="text-sm text-orange-700 space-y-1">
                        <li>• Complete document capture workflow</li>
                        <li>• Basic validation and quality checks</li>
                        <li>• Face detection and basic liveness</li>
                        <li>• Form filling and data entry</li>
                        <li>• Progress saving and resume</li>
                      </ul>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-800 mb-2">Smart Sync Strategy</h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Queue operations for later sync</li>
                        <li>• Compress data before transmission</li>
                        <li>• Incremental sync with delta updates</li>
                        <li>• Retry with exponential backoff</li>
                        <li>• Background sync when connected</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Network Optimization */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Network className="h-5 w-5 text-blue-500" />
                    Network Optimization
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-green-800 mb-2">Bandwidth Optimization</h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Image compression (JPEG 85% quality)</li>
                        <li>• Progressive image loading</li>
                        <li>• Delta sync for updates</li>
                        <li>• Request batching and deduplication</li>
                        <li>• CDN for static assets</li>
                      </ul>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <h4 className="font-medium text-purple-800 mb-2">Connection Management</h4>
                      <ul className="text-sm text-purple-700 space-y-1">
                        <li>• Adaptive timeout based on network</li>
                        <li>• Connection pooling and reuse</li>
                        <li>• Graceful degradation on slow networks</li>
                        <li>• Network quality detection</li>
                        <li>• Offline mode auto-switching</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Retry & Resume Logic */}
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-semibold mb-3">Intelligent Retry & Resume Flow</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="bg-background p-3 rounded border mb-2">
                      <Upload className="h-6 w-6 mx-auto mb-1 text-blue-500" />
                      <div className="text-sm font-medium">Upload Attempt</div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Detect network failure, save progress locally
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="bg-background p-3 rounded border mb-2">
                      <Battery className="h-6 w-6 mx-auto mb-1 text-orange-500" />
                      <div className="text-sm font-medium">Smart Retry</div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Exponential backoff, network quality check
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="bg-background p-3 rounded border mb-2">
                      <CheckCircle className="h-6 w-6 mx-auto mb-1 text-green-500" />
                      <div className="text-sm font-medium">Resume Success</div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Continue from last checkpoint, sync delta
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Patterns */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              Integration Patterns & SDK Implementation
            </CardTitle>
            <CardDescription>Flexible integration options for different client applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                {/* Native SDK */}
                <div className="p-4 border rounded-lg">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Smartphone className="h-5 w-5 text-green-500" />
                    Native SDK Integration
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="font-medium">Best For:</div>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Banking apps</li>
                      <li>• Fintech applications</li>
                      <li>• High-volume usage</li>
                    </ul>
                    <div className="font-medium mt-3">Features:</div>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Full offline capability</li>
                      <li>• Custom UI theming</li>
                      <li>• Advanced callbacks</li>
                      <li>• Performance optimization</li>
                    </ul>
                  </div>
                  <Badge variant="default" className="mt-3">
                    Recommended
                  </Badge>
                </div>

                {/* Web Redirect */}
                <div className="p-4 border rounded-lg">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Network className="h-5 w-5 text-blue-500" />
                    Web Redirect Flow
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="font-medium">Best For:</div>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• E-commerce platforms</li>
                      <li>• Quick integrations</li>
                      <li>• Low-volume usage</li>
                    </ul>
                    <div className="font-medium mt-3">Features:</div>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• No SDK integration</li>
                      <li>• Hosted solution</li>
                      <li>• Webhook callbacks</li>
                      <li>• Mobile-optimized web</li>
                    </ul>
                  </div>
                  <Badge variant="secondary" className="mt-3">
                    Quick Setup
                  </Badge>
                </div>

                {/* API Integration */}
                <div className="p-4 border rounded-lg">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Server className="h-5 w-5 text-purple-500" />
                    API Integration
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="font-medium">Best For:</div>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Custom implementations</li>
                      <li>• Backend processing</li>
                      <li>• Bulk operations</li>
                    </ul>
                    <div className="font-medium mt-3">Features:</div>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• RESTful APIs</li>
                      <li>• Webhook support</li>
                      <li>• Custom workflows</li>
                      <li>• Server-side processing</li>
                    </ul>
                  </div>
                  <Badge variant="outline" className="mt-3">
                    Advanced
                  </Badge>
                </div>
              </div>

              {/* Implementation Example */}
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-semibold mb-3">Native SDK Implementation Example</h4>
                <div className="bg-background p-3 rounded border font-mono text-sm">
                  <div className="text-green-600">// Initialize KYC SDK</div>
                  <div>
                    <span className="text-blue-600">const</span> kycSDK = <span className="text-purple-600">new</span>{" "}
                    KYCBharatSDK({"{"}
                  </div>
                  <div className="ml-4">apiKey: 'your-api-key',</div>
                  <div className="ml-4">environment: 'production',</div>
                  <div className="ml-4">offlineMode: true,</div>
                  <div className="ml-4">language: 'hi', // Hindi</div>
                  <div className="ml-4">theme: 'government'</div>
                  <div>{"});"}</div>
                  <br />
                  <div className="text-green-600">// Start KYC flow</div>
                  <div>\
                    kycSDK.startKYC({"{"}
                  </div>
                  <div className="ml-4">documentType: 'aadhaar',</div>
                  <div className="ml-4">
                    onSuccess: function(result) {"{"}
                    {"}"},
                  </div>
                  <div className="ml-4">
                    onError: function(error) {"{"}
                    {"}"},
                  </div>
                  <div className="ml-4">
                    onProgress: function(step) {"{"}
                    {"}"},
                  </div>
                  <div>{"});"}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Metrics */}\
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-6 w-6 text-primary" />
              Performance Targets & Optimization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <HardDrive className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-700">≤15MB</div>
                <div className="text-sm text-green-600">Total SDK Size</div>
                <div className="text-xs text-muted-foreground mt-1">Including all features</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <Cpu className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-700">≤2GB</div>
                <div className="text-sm text-blue-600">RAM Usage</div>
                <div className="text-xs text-muted-foreground mt-1">Peak memory consumption</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <Battery className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-700">≤5%</div>
                <div className="text-sm text-purple-600">Battery Impact</div>
                <div className="text-xs text-muted-foreground mt-1">Per KYC session</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <Network className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-orange-700">≤500KB</div>
                <div className="text-sm text-orange-600">Data Usage</div>
                <div className="text-xs text-muted-foreground mt-1">Per successful KYC</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
