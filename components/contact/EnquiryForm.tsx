"use client";

import { useState } from "react";
import { MessageCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { COMPANY, waHref } from "@/lib/utils";
import { cn } from "@/lib/utils";

const serviceOptions = [
  "LED Screens & Video Walls",
  "Professional Audio",
  "DJ Sound Systems",
  "Stage Trussing",
  "Lighting",
  "Audio-Visual Solutions",
  "Special Effects",
];

const eventTypeOptions = [
  "Wedding / Reception",
  "Live Concert",
  "Corporate Event",
  "DJ Night",
  "Exhibition",
  "Private Celebration",
  "Other",
];

type FormState = {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
  services: string[];
  requirements: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  eventType: "",
  eventDate: "",
  location: "",
  services: [],
  requirements: "",
};

export function EnquiryForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [opened, setOpened] = useState(false);

  function toggleService(service: string) {
    setForm((f) => ({
      ...f,
      services: f.services.includes(service)
        ? f.services.filter((s) => s !== service)
        : [...f.services, service],
    }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10)
      next.phone = "Please enter a valid phone number.";
    if (!form.eventType) next.eventType = "Please select an event type.";
    if (!form.eventDate) next.eventDate = "Please select an event date.";
    if (!form.location.trim()) next.location = "Please enter the event location.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildMessage() {
    const lines = [
      "Hello Meher Events, I would like to enquire about your event production services.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Event Type: ${form.eventType}`,
      `Event Date: ${form.eventDate}`,
      `Location: ${form.location}`,
      `Required Services: ${form.services.length ? form.services.join(", ") : "Not specified"}`,
      `Additional Requirements: ${form.requirements || "None"}`,
    ];
    return encodeURIComponent(lines.join("\n"));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) {
      setOpened(false);
      return;
    }
    const url = `${waHref(COMPANY.whatsappNumber)}?text=${buildMessage()}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setOpened(true);
  }

  const inputClass =
    "w-full min-w-0 rounded-none border border-line bg-ivory px-4 py-3 font-body text-base text-espresso lg:text-sm placeholder:text-muted/60 focus:border-gold focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block font-body text-xs uppercase tracking-[0.15em] text-muted">
            Full Name
          </label>
          <input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className={inputClass}
            placeholder="Your full name"
          />
          {errors.name && <p className="mt-1 font-body text-xs text-red-400">{errors.name}</p>}
        </div>
        <div>
          <label className="mb-2 block font-body text-xs uppercase tracking-[0.15em] text-muted">
            Phone Number
          </label>
          <input
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            className={inputClass}
            placeholder="+91 XXXXX XXXXX"
            type="tel"
          />
          {errors.phone && <p className="mt-1 font-body text-xs text-red-400">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block font-body text-xs uppercase tracking-[0.15em] text-muted">
            Event Type
          </label>
          <select
            value={form.eventType}
            onChange={(e) => setForm((f) => ({ ...f, eventType: e.target.value }))}
            className={cn(inputClass, "appearance-none")}
          >
            <option value="" className="bg-ivory">Select event type</option>
            {eventTypeOptions.map((o) => (
              <option key={o} value={o} className="bg-ivory">
                {o}
              </option>
            ))}
          </select>
          {errors.eventType && (
            <p className="mt-1 font-body text-xs text-red-400">{errors.eventType}</p>
          )}
        </div>
        <div>
          <label className="mb-2 block font-body text-xs uppercase tracking-[0.15em] text-muted">
            Event Date
          </label>
          <input
            type="date"
            value={form.eventDate}
            onChange={(e) => setForm((f) => ({ ...f, eventDate: e.target.value }))}
            className={cn(inputClass, "h-[50px] appearance-none lg:h-[46px] [color-scheme:light]")}
          />
          {errors.eventDate && (
            <p className="mt-1 font-body text-xs text-red-400">{errors.eventDate}</p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-2 block font-body text-xs uppercase tracking-[0.15em] text-muted">
          Event Location
        </label>
        <input
          value={form.location}
          onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
          className={inputClass}
          placeholder="Venue name and area"
        />
        {errors.location && (
          <p className="mt-1 font-body text-xs text-red-400">{errors.location}</p>
        )}
      </div>

      <div>
        <label className="mb-3 block font-body text-xs uppercase tracking-[0.15em] text-muted">
          Services Required
        </label>
        <div className="flex flex-wrap gap-3">
          {serviceOptions.map((service) => {
            const checked = form.services.includes(service);
            return (
              <button
                type="button"
                key={service}
                onClick={() => toggleService(service)}
                className={cn(
                  "flex items-center gap-2 border px-4 py-2.5 font-body text-xs uppercase tracking-[0.1em] transition-all duration-300",
                  checked
                    ? "border-gold bg-gold/10 text-gold-dark"
                    : "border-line text-espresso/60 hover:border-gold-dark/40"
                )}
              >
                {checked && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
                {service}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="mb-2 block font-body text-xs uppercase tracking-[0.15em] text-muted">
          Additional Requirements
        </label>
        <textarea
          value={form.requirements}
          onChange={(e) => setForm((f) => ({ ...f, requirements: e.target.value }))}
          rows={4}
          className={inputClass}
          placeholder="Anything else we should know about your event"
        />
      </div>

      <div className="mt-2 flex flex-col items-start gap-4">
        <Button type="submit" variant="primary" className="w-full px-4 sm:w-auto sm:px-8">
          <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>
            Send <span className="hidden sm:inline">Enquiry </span>via WhatsApp
          </span>
        </Button>
        {opened && (
          <p className="font-body text-xs text-muted">
            WhatsApp opened in a new tab with your details filled in — press
            send there to reach us. If it didn&apos;t open, check your
            browser&apos;s pop-up settings.
          </p>
        )}
      </div>
    </form>
  );
}
