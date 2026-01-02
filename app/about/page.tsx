import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "About Us - LeasifAI",
  description: "Learn about LeasifAI's mission to transform commercial leasing through AI-powered solutions.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/leasifai-logo-new.jpeg"
              alt="LeasifAI Logo"
              width={40}
              height={40}
              className="rounded"
            />
            <span className="font-bold text-xl text-primary">LeasifAI</span>
          </Link>
          <Link href="/">
            <Button variant="outline" size="sm">
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-4 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            About LeasifAI
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Transforming commercial leasing through intelligent technology
          </p>
        </section>

        {/* Problem & Solution */}
        <section className="space-y-6">
          <Card className="p-6 md:p-8 bg-white">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">The Problem</h2>
            <p className="text-gray-700 leading-relaxed">
              Commercial leasing is complex, time-consuming, and often opaque. MSMEs struggle to find 
              suitable properties, while landlords face challenges in tenant screening and lease management. 
              Traditional processes involve endless paperwork, delayed communications, and lack of transparency.
            </p>
          </Card>

          <Card className="p-6 md:p-8 bg-white border-primary/20">
            <h2 className="text-2xl font-bold text-primary mb-4">Our Solution</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              LeasifAI leverages artificial intelligence to streamline the entire commercial leasing lifecycle. 
              We connect property owners with MSMEs through an intelligent platform that simplifies property 
              discovery, automates feasibility studies, facilitates contract management, and provides real-time 
              insights.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>AI-Powered Matching:</strong> Smart algorithms connect tenants with ideal properties</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Automated Feasibility:</strong> Instant business viability assessments</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Digital Contracts:</strong> Seamless lease agreement management</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>24/7 AI Assistant:</strong> Instant support for all your leasing questions</span>
              </li>
            </ul>
          </Card>
        </section>

        {/* What We Do */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center">What We Do</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-primary mb-2">For Tenants</h3>
              <p className="text-gray-600 text-sm">
                Discover properties, run feasibility studies, submit applications, and manage leases—all in one place.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-orange-500 mb-2">For Landlords</h3>
              <p className="text-gray-600 text-sm">
                List properties, screen tenants, manage contracts, and track performance with data-driven insights.
              </p>
            </Card>
          </div>
        </section>

        {/* Achievements */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center">Our Achievements</h2>
          
          {/* Startup Muntinlupa 2025 Award */}
          <Card className="p-6 md:p-8 bg-white border-gray-200">
            <div className="space-y-4">
              <div className="w-full">
                <Image
                  src="/achievement.jpg"
                  alt="LeasifAI at Startup Muntinlupa 2025"
                  width={800}
                  height={600}
                  className="rounded-lg w-full h-auto object-cover"
                  priority
                />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                  𝐏𝐚𝐠𝐛𝐚𝐭𝐢, 𝐋𝐞𝐚𝐬𝐢𝐟𝐀𝐈! 🎉
                </h3>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                  Nagkamit ang TBIDO-supported start-up ng <strong>1st Runner Up at halagang ₱30,000</strong> sa 
                  Startup Muntinlupa 2025 na ginanap noong Nobyembre 25. Ang patimpalak ay isang taunang Business 
                  Pitching Competition na nagpapayabong ng kaalaman at talento ng mga estudyante bilang mga young innovators.
                </p>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                  Ang kanilang talento at husay ay naglalarawan ng #𝐭𝐚𝐭𝐚𝐤𝐏𝐔𝐏𝐢𝐚𝐧 na kinikilala sa larangan ng inobasyon.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between pt-2">
                  <p className="text-sm text-gray-600 italic">
                    #PUPakoTagumpayTayo #PUPParaSaBayan
                  </p>
                  <a
                    href="https://www.facebook.com/ThePUPOfficial/posts/1303422631811937"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline underline-offset-2"
                  >
                    View on Facebook →
                  </a>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-1">AI</div>
              <p className="text-sm text-gray-600">Powered Platform</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-1">24/7</div>
              <p className="text-sm text-gray-600">Support Available</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-1">100%</div>
              <p className="text-sm text-gray-600">Digital Process</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-1">Fast</div>
              <p className="text-sm text-gray-600">Turnaround Time</p>
            </Card>
          </div>
        </section>

        {/* The Team */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center">The Team</h2>
          <Card className="p-6 md:p-8">
            <div className="space-y-6">
              <div className="w-full">
                <Image
                  src="/team.jpg"
                  alt="LeasifAI Team"
                  width={800}
                  height={500}
                  className="rounded-lg w-full h-auto object-cover"
                  priority
                />
              </div>
              <div className="text-center space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  LeasifAI is built by a dedicated team of technologists, real estate experts, and AI specialists 
                  passionate about solving real-world problems through innovation.
                </p>
                <p className="text-gray-600 text-sm">
                  Our diverse backgrounds in PropTech, machine learning, and commercial real estate combine to 
                  create a platform that truly understands the needs of both landlords and tenants.
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* CTA */}
        <section className="text-center py-8">
          <Card className="p-8 bg-white border-primary/20">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Leasing Experience?
            </h2>
            <p className="text-gray-600 mb-6 max-w-xl mx-auto">
              Join LeasifAI today and discover how AI can simplify commercial leasing.
            </p>
            <Link href="/">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} LeasifAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
