"use client";

import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { BRAND_NAME, CONTACT_EMAIL, PHONE_NUMBER, ADDRESS } from "@/config";
import { MapPin, Mail, Phone } from "lucide-react";

const goals = [
  "Increase Brand Awareness",
  "Generate Leads",
  "Drive Sales",
  "Improve Engagement",
  "Grow Audience",
];

const FormSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  company: z.string().min(2, { message: "Company name must be at least 2 characters." }),
  website: z.string().url({ message: "Please enter a valid URL." }),
  monthlySpend: z.string().nonempty({ message: "Please select your monthly spend." }),
  goals: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one goal.",
  }),
  message: z.string().optional(),
  consent: z.boolean().refine(val => val === true, {
    message: "You must agree to the terms.",
  }),
});

type FormData = z.infer<typeof FormSchema>;

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      website: "",
      goals: [],
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    // Here you would typically call a server action
    console.log(data);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "Request Sent!",
      description: "We've received your details and will be in touch within 24 hours.",
    });
    form.reset();
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Tell Us About Your Goals</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Share a few details and we&apos;ll come back with next steps within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Jane Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="jane.doe@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company</FormLabel>
                      <FormControl>
                        <Input placeholder="Example Inc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="website"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Website</FormLabel>
                      <FormControl>
                        <Input type="url" placeholder="https://example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                  control={form.control}
                  name="monthlySpend"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>What is your approximate monthly social media spend?</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a range" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="< $2.5k">Less than $2,500</SelectItem>
                          <SelectItem value="$2.5k - $5k">$2,500 - $5,000</SelectItem>
                          <SelectItem value="$5k - $10k">$5,000 - $10,000</SelectItem>
                           <SelectItem value="$10k+">$10,000+</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us a little bit about your project..."
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="consent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          You agree to our friendly privacy policy.
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
              <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Sending..." : "Send Request"}
              </Button>
            </form>
          </Form>

          <div className="bg-card p-8 rounded-lg space-y-6">
            <h3 className="text-2xl font-headline font-bold">Or, The Old-Fashioned Way</h3>
            <div className="space-y-4 text-muted-foreground">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-4 group">
                <Mail className="h-5 w-5 text-primary"/>
                <span className="group-hover:text-foreground transition-colors">{CONTACT_EMAIL}</span>
              </a>
              <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-4 group">
                <Phone className="h-5 w-5 text-primary"/>
                <span className="group-hover:text-foreground transition-colors">{PHONE_NUMBER}</span>
              </a>
              <div className="flex items-center gap-4">
                <MapPin className="h-5 w-5 text-primary"/>
                <span>{ADDRESS}</span>
              </div>
            </div>
             <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.297400030068!2d-122.39523318468153!3d37.78374297975817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858063a4a621c1%3A0x1b91b93f7fa459ce!2s123%20Market%20St%2C%20San%20Francisco%2C%20CA%2094103%2C%20USA!5e0!3m2!1sen!2s!4v1628542661555!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    title="Google Maps location of our office"
                ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
