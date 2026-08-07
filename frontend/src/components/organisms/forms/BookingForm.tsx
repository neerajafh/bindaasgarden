"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { submitBooking } from "@/lib/api";
import { Button } from "@/components/atoms/Button";
import { Input, Label, Select, Textarea } from "@/components/atoms/FormFields";

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a valid phone number"),
  date: z.string().min(1, "Select a date"),
  time_slot: z.string().min(1, "Select a time slot"),
  location: z.string().min(3, "Enter the site location"),
  service: z.string().min(1, "Select a service"),
  message: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const TIME_SLOTS = [
  "09:00 – 11:00",
  "11:00 – 13:00",
  "14:00 – 16:00",
  "16:00 – 18:00",
];

export function BookingForm({
  services,
}: {
  services: { title: string; slug: string }[];
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      date: "",
      time_slot: "",
      location: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = async (values: BookingFormValues) => {
    const result = await submitBooking(values);
    if (result.success) {
      toast.success("Site visit booked", {
        description: "We'll confirm your appointment shortly.",
      });
      reset();
    } else {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const minDate = new Date().toISOString().split("T")[0];

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="glass space-y-5 rounded-[1.75rem] p-6 md:p-8"
      noValidate
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="booking-name">Full name</Label>
          <Input
            id="booking-name"
            autoComplete="name"
            {...register("name")}
            aria-invalid={!!errors.name}
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.name.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="booking-email">Email</Label>
          <Input
            id="booking-email"
            type="email"
            autoComplete="email"
            {...register("email")}
            aria-invalid={!!errors.email}
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="booking-phone">Phone</Label>
          <Input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            {...register("phone")}
            aria-invalid={!!errors.phone}
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.phone.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="booking-service">Service interest</Label>
          <Select
            id="booking-service"
            {...register("service")}
            aria-invalid={!!errors.service}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </Select>
          {errors.service ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.service.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="booking-date">Preferred date</Label>
          <Input
            id="booking-date"
            type="date"
            min={minDate}
            {...register("date")}
            aria-invalid={!!errors.date}
          />
          {errors.date ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.date.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="booking-time">Time slot</Label>
          <Select
            id="booking-time"
            {...register("time_slot")}
            aria-invalid={!!errors.time_slot}
          >
            <option value="">Select a time</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </Select>
          {errors.time_slot ? (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.time_slot.message}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="booking-location">Site location</Label>
        <Input
          id="booking-location"
          placeholder="City, neighbourhood, or full address"
          {...register("location")}
          aria-invalid={!!errors.location}
        />
        {errors.location ? (
          <p className="mt-1.5 text-xs text-red-700">{errors.location.message}</p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="booking-message">Notes (optional)</Label>
        <Textarea
          id="booking-message"
          placeholder="Tell us about your space, goals, or preferred plants…"
          {...register("message")}
        />
      </div>

      <Button type="submit" variant="gold" size="lg" disabled={isSubmitting} className="w-full md:w-auto">
        {isSubmitting ? "Booking…" : "Book site visit"}
      </Button>
    </form>
  );
}
