"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { submitLead } from "@/lib/api";
import { Button } from "@/components/atoms/Button";
import { Input, Label, Select, Textarea } from "@/components/atoms/FormFields";

const rentalSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a valid phone number"),
  company: z.string().optional(),
  rental_type: z.string().min(1, "Select a rental type"),
  duration: z.string().min(1, "Select a duration"),
  message: z.string().min(10, "Please share a little more detail"),
});

type RentalFormValues = z.infer<typeof rentalSchema>;

export function PlantRentalInquiryForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RentalFormValues>({
    resolver: zodResolver(rentalSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      rental_type: "",
      duration: "",
      message: "",
    },
  });

  const onSubmit = async (values: RentalFormValues) => {
    const result = await submitLead({ ...values, source: "plant-rental" });
    if (result.success) {
      toast.success("Inquiry received", {
        description: "We'll prepare a plant rental proposal for you.",
      });
      reset();
    } else {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="glass space-y-5 rounded-[1.75rem] p-6 md:p-8"
      noValidate
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="rental-name">Full name</Label>
          <Input id="rental-name" {...register("name")} aria-invalid={!!errors.name} />
          {errors.name ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.name.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="rental-email">Email</Label>
          <Input
            id="rental-email"
            type="email"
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
          <Label htmlFor="rental-phone">Phone</Label>
          <Input
            id="rental-phone"
            type="tel"
            {...register("phone")}
            aria-invalid={!!errors.phone}
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.phone.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="rental-company">Company (optional)</Label>
          <Input id="rental-company" {...register("company")} />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="rental-type">Rental type</Label>
          <Select id="rental-type" {...register("rental_type")} aria-invalid={!!errors.rental_type}>
            <option value="">Select type</option>
            <option value="corporate">Corporate / office</option>
            <option value="event">Event / wedding</option>
            <option value="residential">Residential temporary</option>
            <option value="retail">Retail / hospitality</option>
          </Select>
          {errors.rental_type ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.rental_type.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="rental-duration">Duration</Label>
          <Select id="rental-duration" {...register("duration")} aria-invalid={!!errors.duration}>
            <option value="">Select duration</option>
            <option value="1-week">1 week</option>
            <option value="1-month">1 month</option>
            <option value="3-months">3 months</option>
            <option value="6-months">6+ months</option>
            <option value="event-day">Single event day</option>
          </Select>
          {errors.duration ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.duration.message}</p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="rental-message">Project details</Label>
        <Textarea
          id="rental-message"
          placeholder="Space size, style preference, plant types…"
          {...register("message")}
          aria-invalid={!!errors.message}
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs text-red-700">{errors.message.message}</p>
        ) : null}
      </div>

      <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Request proposal"}
      </Button>
    </form>
  );
}
