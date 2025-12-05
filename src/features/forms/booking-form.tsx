/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { addHours, format } from "date-fns";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { serviceGroups } from "@/lib/content";

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a phone number"),
  service: z.string().min(1, "Select a service"),
  date: z.date({ required_error: "Choose a date" }),
  time: z.string().min(1, "Add a time"),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export function BookingForm({ className }: { className?: string }) {
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      time: "09:00",
      notes: "",
      service: serviceGroups[0]?.title ?? "",
      date: addHours(new Date(), 24),
    },
  });

  const availableServices = useMemo(
    () => serviceGroups.map((s) => s.title),
    []
  );

  const onSubmit = (values: BookingFormValues) => {
    toast.success("Session request received", {
      description: `We will confirm within 24 hours for ${values.service} on ${format(
        values.date,
        "PPP"
      )} at ${values.time}.`,
    });
    form.reset({
      ...values,
      notes: "",
    });
  };

  return (
    <div className={cn("rounded-2xl border border-border/70 bg-white/90 p-6 shadow-card", className)}>
      <div className="mb-6 space-y-2">
        <p className="text-sm font-semibold text-primary">Book a session</p>
        <p className="text-lg font-semibold text-foreground">
          Quick scheduling, no login needed.
        </p>
        <p className="text-sm text-muted-foreground">
          Pick your service, date, and time. We respond within 24 hours.
        </p>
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
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Service</FormLabel>
                  <FormControl>
                    <Select value={field.value} onChange={field.onChange}>
                      <option value="" disabled>
                        Select a service
                      </option>
                      {availableServices.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Date</FormLabel>
                  <FormControl>
                    <div className="w-full rounded-lg border border-input bg-background">
                      <Calendar
                        className="w-full"
                        mode="single"
                        selected={field.value}
                        onSelect={(day) => field.onChange(day ?? field.value)}
                        disabled={(date) => date < new Date()}
                        required
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="time"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred time</FormLabel>
                  <FormControl>
                    <Input type="time" {...field} />
                  </FormControl>
                  <FormMessage />
                  <p className="text-xs text-muted-foreground">
                    We’ll confirm availability or propose closest slots.
                  </p>
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Notes (optional)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="What would you like us to know ahead of the session?"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" size="lg" className="shadow-md">
              Submit request
            </Button>
            <Label className="text-xs text-muted-foreground">
              Confidential. We respond within 24 hours.
            </Label>
          </div>
        </form>
      </Form>
    </div>
  );
}

