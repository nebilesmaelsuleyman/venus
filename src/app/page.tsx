import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/Card";

const featuredSegments = [
  {
    title: "Cosmetics & Beauty",
    description: "Premium formulated skincare, serums, and luxury body care for high-end retail.",
    icon: "✨",
    href: "/catalog?segment=cosmetics",
  },
  {
    title: "Hospitality & Spa",
    description: "Bespoke guest amenities, bulk formulations, and custom scented soaps.",
    icon: "🏨",
    href: "/catalog?segment=hospitality",
  },
  {
    title: "Dermatological & Medical",
    description: "Hypoallergenic, therapeutic formulations tested for sensitive and problem skin.",
    icon: "🔬",
    href: "/catalog?segment=dermo",
  },
  {
    title: "Private Label",
    description: "Turnkey manufacturing from formula development to custom packaging.",
    icon: "🏷️",
    href: "/private-label",
  },
];

const featuredProducts = [
  {
    name: "Lavender Dream Bar Soap",
    category: "Cold Process Bar Soap",
    description: "Handcrafted with organic lavender essential oil and shea butter. Gentle on sensitive skin.",
    price: "$18.00",
    href: "/products/lavender-dream-bar-soap",
  },
  {
    name: "Citrus Burst Body Lotion",
    category: "Body Care",
    description: "Lightweight, fast-absorbing lotion with vitamin C-rich citrus extracts.",
    price: "$28.00",
    href: "/products/citrus-burst-body-lotion",
  },
  {
    name: "Rose Gold Face Cleanser",
    category: "Face Care",
    description: "Gentle cream cleanser with rosehip oil and 24k gold particles.",
    price: "$42.00",
    href: "/products/rose-gold-face-cleanser",
  },
];

const stats = [
  { number: "36+", label: "Market Segments" },
  { number: "500+", label: "Product Formulations" },
  { number: "100%", label: "Cruelty Free & Organic" },
  { number: "50+", label: "Global B2B Partners" },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main id="main-content" className="flex-1 pt-16 lg:pt-20">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-b from-muted to-background">
          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase bg-accent/10 text-accent border border-accent/20">
                Quiet Luxury Soap & Skincare
              </span>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground leading-tight">
                Crafted for Perfection, Manufactured for Scale
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                VENUS manufactures premium artisanal soaps and skincare products for luxury retail, hospitality, and B2B private label partners.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link href="/catalog">
                  <Button variant="accent" size="lg" className="w-full sm:w-auto">
                    Explore Catalog
                  </Button>
                </Link>
                <Link href="/private-label">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Private Label Inquiry
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Decorative Divider */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </section>

        {/* Stats Section */}
        <section className="py-12 lg:py-16 border-y border-border bg-background">
          <div className="container">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <p className="font-display font-bold text-3xl sm:text-4xl text-accent">
                    {stat.number}
                  </p>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Segments */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center space-y-4 mb-16">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
                Market Segments We Serve
              </h2>
              <p className="text-muted-foreground text-lg">
                Tailored formulations and packaging solutions across 36 specialized industries.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredSegments.map((segment) => (
                <Card key={segment.title} variant="outlined" hover className="flex flex-col justify-between">
                  <CardContent className="space-y-4 pt-6">
                    <span className="text-4xl block mb-2">{segment.icon}</span>
                    <CardTitle>{segment.title}</CardTitle>
                    <CardDescription className="text-base">{segment.description}</CardDescription>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <Link href={segment.href} className="inline-flex items-center text-accent hover:text-accent-hover font-medium text-sm group">
                      Learn More
                      <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/segments">
                <Button variant="secondary" size="md">
                  View All 36 Segments
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 lg:py-32 bg-muted/50 border-y border-border">
          <div className="container">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
                  Signature Formulations
                </h2>
                <p className="text-muted-foreground text-lg max-w-xl">
                  Handcrafted with pure botanical extracts, organic essential oils, and sustainable ingredients.
                </p>
              </div>
              <Link href="/catalog">
                <Button variant="outline" size="md">
                  Browse Catalog
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <Card key={product.name} variant="default" hover className="overflow-hidden group">
                  <div className="aspect-square bg-muted-foreground/10 flex items-center justify-center p-8 relative">
                    <span className="text-6xl opacity-30 group-hover:scale-105 transition-transform duration-300">🌿</span>
                    <span className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {product.category}
                    </span>
                  </div>
                  <CardContent className="space-y-3 p-6">
                    <CardTitle className="group-hover:text-accent transition-colors">
                      {product.name}
                    </CardTitle>
                    <CardDescription>{product.description}</CardDescription>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="font-display font-bold text-xl text-foreground">
                        {product.price}
                      </span>
                      <Link href={product.href}>
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Private Label B2B CTA */}
        <section className="py-20 lg:py-32 bg-charcoal text-ivory relative overflow-hidden">
          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase bg-accent/20 text-accent border border-accent/30">
                B2B & Private Label
              </span>

              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-ivory">
                Build Your Own Skincare Line with VENUS
              </h2>

              <p className="text-lg sm:text-xl text-ivory-dark/80 leading-relaxed max-w-2xl mx-auto">
                From custom formula R&D to sustainable packaging design, we bring your brand vision to life with low minimum order quantities.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link href="/private-label">
                  <Button variant="accent" size="lg" className="w-full sm:w-auto">
                    Request Private Label Quote
                  </Button>
                </Link>
                <Link href="/wholesale">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-ivory border-ivory/30 hover:bg-ivory/10">
                    Wholesale Account
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}