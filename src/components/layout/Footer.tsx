'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'Your Brand',
  tagline: 'Connect with us easily - your gateway to personalized solutions and support.',
  contactInfo: {
    email: 'hello@yourbrand.com',
    phone: '+1 (555) 123-4567',
    address: '123 Business St, Suite 100, City, State 12345',
  },
  companyLinks: [
    { title: 'About Us', href: '/about' },
    { title: 'Services', href: '/services' },
  ],
  legalLinks: [
    { title: 'Privacy Policy', href: '/privacy' },
    { title: 'Terms of Service', href: '/terms' },
  ],
  socialLinks: [
    { title: 'Facebook', href: 'https://facebook.com' },
    { title: 'LinkedIn', href: 'https://linkedin.com' },
  ],
  copyright: '© 2024 Your Brand. All rights reserved.',
  ctaText: 'Get in Touch',
  ctaHref: '/contact',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  const handleSocialClick = (href: string) => {
    if (typeof window !== 'undefined') {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-foreground">
                  <span data-editable="brandName">{config.brandName}</span>
                </h3>
              </div>
              <p className="text-base mb-6 max-w-md">
                <span data-editable="tagline">{config.tagline}</span>
              </p>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <span data-editable="contactInfo.email">{config.contactInfo.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary" />
                  <span data-editable="contactInfo.phone">{config.contactInfo.phone}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-primary mt-0.5" />
                  <span data-editable="contactInfo.address">{config.contactInfo.address}</span>
                </div>
              </div>

              <Button
                onClick={handleCTAClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => navigate(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].title`}>{link.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-3">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => navigate(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].title`}>{link.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Section */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            <span data-editable="copyright">{config.copyright}</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {config.socialLinks.map((social, idx) => (
              <button
                key={idx}
                onClick={() => handleSocialClick(social.href)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label={social.title}
                data-editable-href={`socialLinks[${idx}].href`}
                data-href={social.href}
              >
                {idx === 0 && <Facebook className="h-5 w-5" />}
                {idx === 1 && <Linkedin className="h-5 w-5" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
