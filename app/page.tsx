import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Monitor, Wrench, Zap, Package, ArrowRight, Cpu } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: Monitor,
      title: "Custom PC Builds",
      description:
        "Tailored computer systems built to your exact specifications, whether for gaming, content creation, or professional workstations.",
    },
    {
      icon: Package,
      title: "Pre-Built Systems",
      description:
        "High-quality pre-configured computers ready to use out of the box. Perfect for home, office, or education.",
    },
    {
      icon: Wrench,
      title: "Computer Repairs",
      description:
        "Expert diagnostics and repairs for all types of computer hardware and software issues. Fast turnaround guaranteed.",
    },
    {
      icon: Zap,
      title: "Hardware Upgrades",
      description:
        "Boost your computer's performance with RAM upgrades, SSD installations, graphics card replacements, and more.",
    },
    {
      icon: Cpu,
      title: "Component Sales",
      description: "Wide selection of computer components and peripherals from leading brands at competitive prices.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
              Professional Computer Solutions Always
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed max-w-2xl mx-auto text-pretty">
              From custom builds to repairs and upgrades, we deliver expert computer services with quality you can
              trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" variant="secondary" className="text-base">
                View Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our Services</h2>
            <p className="text-muted-foreground text-lg leading-relaxed text-pretty">
              Comprehensive computer solutions backed by years of expertise and a commitment to customer satisfaction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card key={index} className="border-2 hover:border-accent transition-colors">
                <CardHeader>
                  <div className="h-12 w-12 bg-accent text-accent-foreground rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Why Choose Us</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center space-y-3">
                <div className="text-4xl font-bold text-accent">10+</div>
                <h3 className="text-xl font-semibold">Years Experience</h3>
                <p className="text-muted-foreground leading-relaxed">Trusted expertise in computer sales and service</p>
              </div>
              <div className="text-center space-y-3">
                <div className="text-4xl font-bold text-accent">500+</div>
                <h3 className="text-xl font-semibold">Happy Customers</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Satisfied clients across residential and business sectors
                </p>
              </div>
              <div className="text-center space-y-3">
                <div className="text-4xl font-bold text-accent">24/7</div>
                <h3 className="text-xl font-semibold">Support Available</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Get help whenever you need it with our dedicated support
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Contact us today for a free consultation and discover how we can help with all your computer needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="text-base">
                Get a Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-base bg-transparent">
                Call Us Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50 py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div>
              <h3 className="font-bold text-lg mb-3">About Us</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Your trusted partner for computer sales, custom builds, repairs, and upgrades.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Email: info@computerservices.com</li>
                <li>Phone: (555) 123-4567</li>
                <li>Hours: Mon-Sat 9AM-6PM</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Computer Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
