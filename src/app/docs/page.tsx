import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Search, 
  BookOpen, 
  Code, 
  Zap, 
  Shield, 
  Settings, 
  Database,
  ArrowRight,
  ExternalLink,
  Copy,
  Check
} from "lucide-react";
import Link from "next/link";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <div className="h-6 w-6 rounded bg-primary"></div>
              <span className="font-bold">Realtime Server</span>
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search documentation..." className="pl-8 md:w-64" />
              </div>
            </div>
            <nav className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/auth/login">Sign In</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <ScrollArea className="h-[calc(100vh-8rem)]">
              <div className="space-y-4">
                <div>
                  <h4 className="mb-2 px-2 text-sm font-semibold">Getting Started</h4>
                  <div className="space-y-1">
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Introduction
                    </Button>
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      <Zap className="mr-2 h-4 w-4" />
                      Quick Start
                    </Button>
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      <Settings className="mr-2 h-4 w-4" />
                      Installation
                    </Button>
                  </div>
                </div>
                
                <Separator />
                
                <div>
                  <h4 className="mb-2 px-2 text-sm font-semibold">API Reference</h4>
                  <div className="space-y-1">
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      <Code className="mr-2 h-4 w-4" />
                      WebSocket API
                    </Button>
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      <Database className="mr-2 h-4 w-4" />
                      REST API
                    </Button>
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      <Shield className="mr-2 h-4 w-4" />
                      Authentication
                    </Button>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="mb-2 px-2 text-sm font-semibold">Guides</h4>
                  <div className="space-y-1">
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      Real-time Chat
                    </Button>
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      Live Dashboard
                    </Button>
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      Gaming Integration
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollArea>
          </aside>

          {/* Main Content */}
          <main className="flex-1 max-w-none">
            <div className="space-y-6">
              {/* Hero Section */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">Documentation</Badge>
                  <Badge variant="secondary">v2.0</Badge>
                </div>
                <h1 className="text-4xl font-bold tracking-tight">
                  Real-time Server Documentation
                </h1>
                <p className="text-xl text-muted-foreground">
                  Everything you need to build amazing real-time applications with our platform.
                </p>
              </div>

              {/* Quick Start Cards */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="group hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-2">
                      <Zap className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">Quick Start</CardTitle>
                    </div>
                    <CardDescription>
                      Get up and running in under 5 minutes
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full justify-between group-hover:bg-muted">
                      Start Building
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-2">
                      <Code className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">API Reference</CardTitle>
                    </div>
                    <CardDescription>
                      Complete API documentation and examples
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full justify-between group-hover:bg-muted">
                      View APIs
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">Tutorials</CardTitle>
                    </div>
                    <CardDescription>
                      Step-by-step guides for common use cases
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full justify-between group-hover:bg-muted">
                      Browse Guides
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Introduction Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5" />
                    <span>Introduction</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Welcome to the Real-time Server documentation. Our platform provides a robust, 
                    scalable solution for building real-time applications with WebSocket connections, 
                    live data synchronization, and low-latency communication.
                  </p>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Key Features</h3>
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="flex items-start space-x-3">
                        <div className="h-2 w-2 rounded-full bg-green-500 mt-2"></div>
                        <div>
                          <h4 className="font-medium">Real-time WebSocket Connections</h4>
                          <p className="text-sm text-muted-foreground">
                            Instant bidirectional communication between clients and server
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="h-2 w-2 rounded-full bg-blue-500 mt-2"></div>
                        <div>
                          <h4 className="font-medium">Auto-scaling Infrastructure</h4>
                          <p className="text-sm text-muted-foreground">
                            Automatically scales to handle millions of concurrent connections
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="h-2 w-2 rounded-full bg-purple-500 mt-2"></div>
                        <div>
                          <h4 className="font-medium">Global Edge Network</h4>
                          <p className="text-sm text-muted-foreground">
                            Low-latency connections from anywhere in the world
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="h-2 w-2 rounded-full bg-orange-500 mt-2"></div>
                        <div>
                          <h4 className="font-medium">Built-in Authentication</h4>
                          <p className="text-sm text-muted-foreground">
                            Secure connections with JWT tokens and OAuth integration
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Code Example */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <Code className="h-5 w-5" />
                      <span>Quick Example</span>
                    </span>
                    <Button variant="outline" size="sm">
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                  </CardTitle>
                  <CardDescription>
                    Connect to our WebSocket server and start receiving real-time data
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted rounded-lg p-4 font-mono text-sm">
                    <div className="space-y-2">
                      <div><span className="text-blue-500">const</span> <span className="text-purple-500">socket</span> = <span className="text-green-500">new</span> <span className="text-yellow-500">WebSocket</span>(<span className="text-green-500">'wss://api.realtime-server.com/ws'</span>);</div>
                      <div></div>
                      <div><span className="text-purple-500">socket</span>.<span className="text-blue-500">onopen</span> = () => {`{`}</div>
                      <div className="pl-4"><span className="text-purple-500">console</span>.<span className="text-blue-500">log</span>(<span className="text-green-500">'Connected to real-time server'</span>);</div>
                      <div>{`}`};</div>
                      <div></div>
                      <div><span className="text-purple-500">socket</span>.<span className="text-blue-500">onmessage</span> = (<span className="text-orange-500">event</span>) => {`{`}</div>
                      <div className="pl-4"><span className="text-blue-500">const</span> <span className="text-purple-500">data</span> = <span className="text-yellow-500">JSON</span>.<span className="text-blue-500">parse</span>(<span className="text-orange-500">event</span>.<span className="text-purple-500">data</span>);</div>
                      <div className="pl-4"><span className="text-purple-500">console</span>.<span className="text-blue-500">log</span>(<span className="text-green-500">'Received:'</span>, <span className="text-purple-500">data</span>);</div>
                      <div>{`}`};</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Popular Guides */}
              <Card>
                <CardHeader>
                  <CardTitle>Popular Guides</CardTitle>
                  <CardDescription>
                    Most helpful tutorials and examples from our community
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { title: "Building a Real-time Chat Application", time: "15 min read", difficulty: "Beginner" },
                      { title: "Creating Live Data Dashboards", time: "20 min read", difficulty: "Intermediate" },
                      { title: "Implementing WebSocket Authentication", time: "10 min read", difficulty: "Advanced" },
                      { title: "Scaling to Million Concurrent Users", time: "25 min read", difficulty: "Expert" },
                    ].map((guide, i) => (
                      <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="space-y-1">
                          <h4 className="font-medium">{guide.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>{guide.time}</span>
                            <Badge variant="outline" className="text-xs">
                              {guide.difficulty}
                            </Badge>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}