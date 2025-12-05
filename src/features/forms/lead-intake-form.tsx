"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const baseSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a phone number"),
  topic: z.string().min(1, "Select an option"),
  message: z.string().min(10, "Add a short note (min 10 characters)"),
});

type LeadFormValues = z.infer<typeof baseSchema>;

type LeadIntakeFormProps = {
  title: string;
  description?: string;
  options: string[];
  context: string;
  className?: string;
};

export function LeadIntakeForm({
  title,
  description,
  options,
  context,
  className,
}: LeadIntakeFormProps) {
  const form = useForm<LeadFormValues>({
    resolver: zodResolver(baseSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      topic: options[0] ?? "",
    },
  });

  const onSubmit = (values: LeadFormValues) => {
    toast.success(`${title} received`, {
      description: `We’ll follow up about ${values.topic} within 24 hours.`,
    });
    form.reset({ ...values, message: "", topic: values.topic });
  };

  return (
    <div className={cn("rounded-2xl border border-border/70 bg-white/90 p-6 shadow-card", className)}>
      <div className="mb-5 space-y-1">
        <p className="text-sm font-semibold text-primary">{context}</p>
        <p className="text-lg font-semibold text-foreground">{title}</p>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <Form {...form}>
        <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your name</FormLabel>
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
                    <Input placeholder="you@email.com" type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="+234 803 123 4567" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topic</FormLabel>
                  <FormControl>
                    <Select value={field.value} onChange={field.onChange}>
                      {options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>How can we help?</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Share a few details so we can route you to the right person."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" className="shadow-md">
              Send request
            </Button>
            <Label className="text-xs text-muted-foreground">
              We respond within 24 hours.
            </Label>
          </div>
        </form>
      </Form>
    </div>
  );
}

