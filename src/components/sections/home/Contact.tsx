'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Get in Touch',
  subtitle: "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
  formTitle: 'Send us a message',
  nameLabel: 'Full Name',
  emailLabel: 'Email Address',
  messageLabel: 'Your Message',
  submitText: 'Send Message',
  contactMethods: [
    {
      title: 'Email Us',
      description: 'Drop us a line anytime',
      value: 'hello@company.com',
    },
    {
      title: 'Call Us',
      description: 'Mon-Fri from 8am to 5pm',
      value: '+1 (555) 123-4567',
    },
    {
      title: 'Visit Us',
      description: 'Come say hello at our office',
      value: '123 Business St, Suite 100, City, ST 12345',
    },
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Reset form
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Methods */}
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold mb-6">
                <span data-editable="contactMethodsTitle">Ways to reach us</span>
              </h3>

              <div className="space-y-6">
                {config.contactMethods.map((method, idx) => (
                  <Card
                    key={idx}
                    className="bg-card text-card-foreground border-border hover:bg-accent/50 transition-colors"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="text-primary mt-1">
                          {idx === 0 && <Mail className="h-6 w-6" />}
                          {idx === 1 && <Phone className="h-6 w-6" />}
                          {idx === 2 && <MapPin className="h-6 w-6" />}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">
                            <span data-editable={`contactMethods[${idx}].title`}>
                              {method.title}
                            </span>
                          </h4>
                          <p className="text-muted-foreground text-sm mb-2">
                            <span data-editable={`contactMethods[${idx}].description`}>
                              {method.description}
                            </span>
                          </p>
                          <p className="font-medium">
                            <span data-editable={`contactMethods[${idx}].value`}>
                              {method.value}
                            </span>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-card text-card-foreground border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">
                  <span data-editable="formTitle">{config.formTitle}</span>
                </h3>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  data-form-id="695be023de94e2de50fbef63"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">
                      <span data-editable="nameLabel">{config.nameLabel}</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="bg-background border-input text-foreground"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">
                      <span data-editable="emailLabel">{config.emailLabel}</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-background border-input text-foreground"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground">
                      <span data-editable="messageLabel">{config.messageLabel}</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="bg-background border-input text-foreground resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  >
                    <span data-editable="submitText">
                      {isSubmitting ? 'Sending...' : config.submitText}
                    </span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
