"use client"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-6 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-center">Welcome to Uswa College Bhowana</h1>
          <nav className="mt-4">
            <ul className="flex justify-center gap-6">
              <li>
                <a href="#home" className="hover:underline">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:underline">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:underline">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section id="home" className="text-center py-12">
          <h2 className="text-4xl font-bold mb-4">Proud Uswians</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Ghulam Abbas Bhatti <br /> Principal
          </p>
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
          >
            Learn More
          </button>
        </section>

        {/* About Section */}
        <section id="about" className="py-12 border-t border-border">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-muted-foreground mb-4">
                Uswa College Bhowana is a reputable educational institution affiliated with BISE Faisalabad, offering quality intermediate programs. We focus on academic excellence, discipline, and character building. Our experienced faculty, modern teaching methods, and student-centered environment prepare learners for higher education and a successful future.
              </p>
              <p className="text-muted-foreground">
                Built with clean code and modern web standards, our approach focuses on performance, accessibility, and
                user experience.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold mb-3">Our Values</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Academic Excellence</li>
                <li>• Integrity</li>
                <li>• Discipline</li>
                <li>• Student Focus</li>
                
              </ul>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-12 border-t border-border">
          <h2 className="text-3xl font-bold mb-6">Courses We Offered</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold mb-3">FSC</h3>
              <p className="text-muted-foreground">
                FSc Pre-Medical, FSc Pre-Enginering
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold mb-3">ICS</h3>
              <p className="text-muted-foreground">Intermediate in Computer Sciens.</p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-xl font-semibold mb-3">FA-IT</h3>
              <p className="text-muted-foreground">FA and FAIT.</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-12 border-t border-border">
          <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-muted-foreground mb-6">Ready to start your project? We'd love to hear from you.</p>
              <div className="space-y-3">
                <p className="flex items-center gap-3">
                  <span className="font-semibold">Email:</span>
                  <span className="text-muted-foreground">uswabhowana@gmail.com</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="font-semibold">Phone:</span>
                  <span className="text-muted-foreground">(0301) 063-7955</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="font-semibold">Address:</span>
                  <span className="text-muted-foreground">Kalri bypass Road Bhowana</span>
                </p>
              </div>
            </div>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                alert("Thank you for your message! We'll get back to you soon.")
              }}
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-6 py-2 rounded-md hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted text-muted-foreground py-8 px-4 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <p>&copy; Uswa Colelge Bhowana is the subsidiary of Jabir Bin Hayan Trust Islamabad.</p>
          <p className="mt-2 text-sm">Working under the supervision of Uswa Education System.</p>
        </div>
      </footer>
    </div>
  )
}