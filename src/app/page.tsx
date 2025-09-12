import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import ConnectionIndicator from "@/components/realtime/ConnectionIndicator";
import LiveDataDemo from "@/components/realtime/LiveDataDemo";
import FeatureCardGrid from "@/components/realtime/FeatureCardGrid";
import { ArrowRight, BookOpen, Play, Github, LogIn, LayoutDashboard } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-6 w-6 rounded bg-primary"></div>
            <span className="font-bold">Realtime Server</span>
          </div>
          <nav className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/docs">Documentation</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/auth/login">
                <LogIn className="mr-2 h-4 w-4" />
                Sign In
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-8 text-center">
            <Badge variant="outline" className="px-4 py-2">
              <span className="mr-2 h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              Real-time Server Application
            </Badge>
            
            <div className="space-y-4">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                Build Real-time Applications
                <br />
                <span className="text-primary">At Lightning Speed</span>
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Experience the power of real-time data synchronization with our 
                modern server application. Watch live data streams, monitor connections, 
                and see updates happen instantly across all connected clients.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button size="lg" className="group" asChild>
                <Link href="/auth/register">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="group" asChild>
                <Link href="/docs">
                  <BookOpen className="mr-2 h-4 w-4" />
                  View Documentation
                </Link>
              </Button>
            </div>

            {/* Live Connection Status */}
            <div className="w-full max-w-4xl mt-8">
              <ConnectionIndicator />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-8">
            <div className="text-center space-y-4">
              <Badge variant="secondary" className="px-4 py-2">
                <Play className="mr-2 h-3 w-3" />
                Live Demo
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                See It In Action
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
                Watch real-time data streams update automatically. This demo showcases 
                live CPU usage, memory consumption, request rates, and latency metrics.
              </p>
            </div>

            <div className="w-full">
              <LiveDataDemo />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-24 lg:py-32 bg-muted/20">
        <FeatureCardGrid />
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <Card className="relative overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col items-center space-y-6 text-center">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                    Ready to Build Something Amazing?
                  </h2>
                  <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
                    Join thousands of developers who are already building the next 
                    generation of real-time applications with our platform.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <Button size="lg" className="group" asChild>
                    <Link href="/auth/register">
                      Start Building Now
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="https://github.com" target="_blank">
                      <Github className="mr-2 h-4 w-4" />
                      View on GitHub
                    </Link>
                  </Button>
                </div>

                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    <span>99.9% Uptime</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                    <span>Global CDN</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                    <span>Enterprise Ready</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="h-6 w-6 rounded bg-primary"></div>
              <span className="font-bold">Realtime Server</span>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/docs" className="text-muted-foreground hover:text-foreground">
                Documentation
              </Link>
              <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
                Dashboard
              </Link>
              <Link href="/auth/login" className="text-muted-foreground hover:text-foreground">
                Sign In
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Realtime Server Application. Built with Next.js and Tailwind CSS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}