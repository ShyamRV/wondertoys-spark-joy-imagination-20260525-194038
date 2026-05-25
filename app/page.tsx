import Image from "next/image";
import { Sparkles, Truck, Shield, Heart, Star, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold text-gradient">WonderToys</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#featured" className="text-foreground hover:text-primary transition-colors">Featured</a>
              <a href="#categories" className="text-foreground hover:text-primary transition-colors">Categories</a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">About</a>
              <button className="bg-primary text-primary-foreground px-6 py-2 rounded-full font-semibold hover:bg-primary/90 transition-colors">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Where Every Playtime is an Adventure
              </h1>
              <p className="text-xl text-muted-foreground">
                Discover magical toys that spark imagination, creativity, and endless joy for children of all ages.
              </p>
              <div className="flex gap-4">
                <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors flex items-center gap-2">
                  Explore Toys <ArrowRight className="w-5 h-5" />
                </button>
                <button className="bg-white text-foreground px-8 py-4 rounded-full font-semibold text-lg border-2 border-border hover:border-primary transition-colors">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-3xl flex items-center justify-center">
                <Sparkles className="w-48 h-48 text-primary/50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Safe & Certified</h3>
                <p className="text-sm text-muted-foreground">All toys tested & approved</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">30-Day Returns</h3>
                <p className="text-sm text-muted-foreground">Hassle-free returns</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Toys */}
      <section id="featured" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Featured Toys</h2>
            <p className="text-lg text-muted-foreground">Handpicked favorites kids love</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Rainbow Building Blocks", price: "$29.99", rating: 5, color: "from-purple-200 to-pink-200" },
              { name: "Adventure Playset", price: "$49.99", rating: 5, color: "from-blue-200 to-cyan-200" },
              { name: "Musical Piano Toy", price: "$34.99", rating: 4, color: "from-yellow-200 to-orange-200" },
            ].map((toy, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                <div className={`aspect-square bg-gradient-to-br ${toy.color} rounded-xl mb-4 flex items-center justify-center`}>
                  <Sparkles className="w-16 h-16 text-white/50" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{toy.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(toy.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">{toy.price}</span>
                  <button className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Shop by Category</h2>
            <p className="text-lg text-muted-foreground">Find the perfect toy for every age</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Building Sets", icon: "🧱", count: "120+" },
              { name: "Dolls & Plush", icon: "🧸", count: "85+" },
              { name: "Puzzles", icon: "🧩", count: "95+" },
              { name: "Outdoor Play", icon: "⚽", count: "60+" },
              { name: "Arts & Crafts", icon: "🎨", count: "110+" },
              { name: "Electronic Toys", icon: "🎮", count: "75+" },
              { name: "Educational", icon: "📚", count: "130+" },
              { name: "Vehicles", icon: "🚗", count: "90+" },
            ].map((category, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} items</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-foreground">Bringing Joy Since 2009</h2>
              <p className="text-lg text-muted-foreground">
                At WonderToys, we believe every child deserves the magic of play. Our carefully curated collection features toys that inspire creativity, foster learning, and create lasting memories.
              </p>
              <div className="space-y-4">
                {[
                  "Rigorous safety testing on all products",
                  "Sustainable and eco-friendly materials",
                  "Toys from trusted global brands",
                  "Expert recommendations for every age",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 shadow-sm text-center">
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <p className="text-muted-foreground">Years Experience</p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 shadow-sm text-center">
                <div className="text-4xl font-bold text-secondary mb-2">50K+</div>
                <p className="text-muted-foreground">Happy Kids</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-6 shadow-sm text-center">
                <div className="text-4xl font-bold text-accent mb-2">500+</div>
                <p className="text-muted-foreground">Toy Brands</p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-2xl p-6 shadow-sm text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">4.9</div>
                <p className="text-muted-foreground">Customer Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-4">Ready to Spark Some Joy?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Join thousands of happy families and discover the perfect toys for your little ones.
          </p>
          <button className="bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors">
            Start Shopping Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
                <span className="text-2xl font-bold">WonderToys</span>
              </div>
              <p className="text-gray-400">Bringing joy and wonder to children everywhere since 2009.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">All Toys</a></li>
                <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">YouTube</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 WonderToys. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
