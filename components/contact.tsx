import { Phone, Mail, MapPin, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(954) 683-9040",
    href: "tel:+19546839040",
  },
  {
    icon: Mail,
    label: "Email",
    value: "Autoglowservices13@outlook.com",
    href: "mailto:Autoglowservices13@outlook.com",
  },
  {
    icon: MapPin,
    label: "Service Area",
    value: "South Florida",
    href: null,
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Every Day: 9AM - 5PM",
    href: null,
  },
]

export function Contact() {
  return (
    <section id="contact" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-primary">
            Get In Touch
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-5xl text-balance">
            Contact{" "}
            <span className="italic text-primary">Us</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            Have questions or need a custom quote? Reach out and our team will
            be happy to assist you.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center rounded-lg border border-border bg-card p-8 text-center transition-colors hover:border-primary/30"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-primary/5">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-sm text-foreground transition-colors hover:text-primary"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-sm text-foreground">{item.value}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
