"use client"

import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle } from "lucide-react";

const FormSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  website: z.string().url({ message: "Please enter a valid website URL." }),
});

type FormData = z.infer<typeof FormSchema>;

const auditBenefits = [
    "Channel health scan",
    "Content gap analysis",
    "Actionable quick-win ideas",
    "A complimentary 30-day roadmap",
];

export default function FreeAudit() {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      website: "",
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    // Here you would typically call a server action
    console.log(data);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "Audit Request Submitted!",
      description: "We'll get back to you with your free social audit soon.",
    });
    form.reset();
  };

  return (
    <section id="free-audit" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="bg-background rounded-lg p-8 md:p-12 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Get a Free Social Audit</h2>
            <p className="text-lg text-muted-foreground mt-4">
              Unlock your brand&apos;s potential. We&apos;ll analyze your social presence and deliver a custom roadmap for growth—absolutely free.
            </p>
            <ul className="mt-6 space-y-3">
                {auditBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                        <span>{benefit}</span>
                    </li>
                ))}
            </ul>
          </div>
          <div className="bg-card p-8 rounded-lg shadow-lg">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                 <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} />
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
                      <FormLabel>Work Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="you@company.com" {...field} />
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
                      <FormLabel>Company Website</FormLabel>
                      <FormControl>
                        <Input type="url" placeholder="https://yourcompany.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? "Submitting..." : "Get My Free Audit"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
