"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BrandButton } from "@/components/brand-button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { quoteInterests, roles } from "@/lib/content";

const fieldClass =
  "h-12! w-full rounded-none! border-rule! bg-cream! px-3! text-base! text-ink! shadow-none! placeholder:text-mist focus-visible:border-brass! focus-visible:ring-brass/30!";

type Errors = Partial<Record<"name" | "email" | "company" | "topic" | "message" | "agree", string>>;

export function InquiryForm({ intent }: { intent: "quote" | "career" }) {
  const params = useSearchParams();
  const presetRole = params.get("role");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState<string | null>(
    intent === "career" && roles.some((role) => role.id === presetRole) ? presetRole : null,
  );
  const [detail, setDetail] = useState("");
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [reference, setReference] = useState<string | null>(null);

  const topics = useMemo(
    () =>
      intent === "quote"
        ? quoteInterests.map((item) => ({ value: item.value, label: item.label }))
        : [
            ...roles.map((role) => ({ value: role.id, label: role.title })),
            { value: "general", label: "General application" },
          ],
    [intent],
  );

  function validate() {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Enter the name the desk should use.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a work email address.";
    }
    if (intent === "quote" && company.trim().length < 2) {
      next.company = "Enter the company that would be the counterparty.";
    }
    if (!topic) next.topic = intent === "quote" ? "Choose a book or the equipment desk." : "Choose a seat or a general application.";
    if (message.trim().length < 12) {
      next.message = "Add a short note so a person could answer it.";
    }
    if (!agree) next.agree = "Confirm you understand this form does not send anything.";
    return next;
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const year = new Date().getFullYear();
    const stamp = Math.floor(10000 + Math.random() * 89999);
    setReference(`BLK-${year}-${stamp}`);
  }

  if (reference) {
    return (
      <div className="border border-rule bg-cream p-6 md:p-8" role="status">
        <p className="eyebrow text-brass">Recorded on this screen</p>
        <h3 className="mt-3 font-serif text-3xl tracking-tight">Reference {reference}</h3>
        <p className="mt-4 text-sm leading-relaxed text-fog">
          {intent === "quote"
            ? "A live desk would now have your name, company, and the book you asked about. This demonstration kept the note in the browser and did not email anyone."
            : "A live hiring desk would now have your note. This demonstration did not email careers@blorktrading.com and did not upload a file."}
          {fileName ? ` The file “${fileName}” stayed on your device.` : ""}
        </p>
        <button
          type="button"
          className="mt-6 text-sm tracking-[0.14em] uppercase underline decoration-brass underline-offset-4"
          onClick={() => {
            setReference(null);
            setAgree(false);
            setMessage("");
          }}
        >
          Write another note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${intent}-name`}>Name</Label>
          <Input
            id={`${intent}-name`}
            className={fieldClass}
            autoComplete="name"
            value={name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${intent}-name-error` : undefined}
            onChange={(event) => setName(event.target.value)}
            placeholder="Jordan Hale"
          />
          {errors.name ? (
            <p id={`${intent}-name-error`} className="text-sm text-signal" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${intent}-email`}>Work email</Label>
          <Input
            id={`${intent}-email`}
            type="email"
            className={fieldClass}
            autoComplete="email"
            value={email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${intent}-email-error` : undefined}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p id={`${intent}-email-error`} className="text-sm text-signal" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${intent}-company`}>
            {intent === "quote" ? "Company" : "Current employer"}
            {intent === "career" ? <span className="font-normal text-mist"> (optional)</span> : null}
          </Label>
          <Input
            id={`${intent}-company`}
            className={fieldClass}
            autoComplete="organization"
            value={company}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? `${intent}-company-error` : undefined}
            onChange={(event) => setCompany(event.target.value)}
            placeholder={intent === "quote" ? "Northline Distributors" : "Optional"}
          />
          {errors.company ? (
            <p id={`${intent}-company-error`} className="text-sm text-signal" role="alert">
              {errors.company}
            </p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${intent}-phone`}>
            Phone <span className="font-normal text-mist">(optional)</span>
          </Label>
          <Input
            id={`${intent}-phone`}
            type="tel"
            className={fieldClass}
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+1 (302) 555-0100"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${intent}-topic`}>{intent === "quote" ? "What do you need supplied?" : "Seat"}</Label>
        <Select
          items={Object.fromEntries(topics.map((item) => [item.value, item.label]))}
          value={topic}
          onValueChange={(value) => setTopic(value)}
        >
          <SelectTrigger
            id={`${intent}-topic`}
            className="h-12! w-full! rounded-none! border-rule! bg-cream! px-3! text-base!"
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={errors.topic ? `${intent}-topic-error` : undefined}
          >
            <SelectValue placeholder={intent === "quote" ? "Choose a book" : "Choose a seat"} />
          </SelectTrigger>
          <SelectContent>
            {topics.map((item) => (
              <SelectItem key={item.value} value={item.value} className="py-2.5! pr-3! text-sm!">
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.topic ? (
          <p id={`${intent}-topic-error`} className="text-sm text-signal" role="alert">
            {errors.topic}
          </p>
        ) : null}
      </div>
      {intent === "quote" ? (
        <div className="space-y-2">
          <Label htmlFor={`${intent}-detail`}>
            Approximate volume or unit count <span className="font-normal text-mist">(optional)</span>
          </Label>
          <Input
            id={`${intent}-detail`}
            className={fieldClass}
            value={detail}
            onChange={(event) => setDetail(event.target.value)}
            placeholder="Example: 25,000 barrels a month, delivered rack, or 40 chassis on a 12-month lease"
          />
        </div>
      ) : (
        <div className="space-y-2">
          <Label htmlFor={`${intent}-file`}>
            Resume <span className="font-normal text-mist">(optional, not uploaded)</span>
          </Label>
          <Input
            id={`${intent}-file`}
            type="file"
            accept=".pdf,.doc,.docx"
            className="h-12! w-full rounded-none! border-rule! bg-cream! pt-2.5! text-sm! file:mr-3 file:border-0 file:bg-transparent file:text-sm file:text-ink"
            onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
          />
          <p className="text-xs leading-relaxed text-mist">
            Choosing a file only shows its name here. This page never uploads it.
          </p>
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor={`${intent}-message`}>
          {intent === "quote" ? "What should the desk know?" : "Why this seat?"}
        </Label>
        <Textarea
          id={`${intent}-message`}
          className="min-h-32 rounded-none! border-rule! bg-cream! px-3! py-3! text-base! shadow-none! focus-visible:border-brass! focus-visible:ring-brass/30!"
          value={message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${intent}-message-error` : undefined}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={
            intent === "quote"
              ? "Grade or equipment, location, timing, and whether credit will need a file."
              : "A few sentences on the work you have actually done."
          }
        />
        {errors.message ? (
          <p id={`${intent}-message-error`} className="text-sm text-signal" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>
      <div className="flex items-start gap-3">
        <Checkbox
          id={`${intent}-agree`}
          checked={agree}
          onCheckedChange={(checked) => setAgree(checked)}
          aria-invalid={Boolean(errors.agree)}
          aria-describedby={errors.agree ? `${intent}-agree-error` : undefined}
          className="mt-1 rounded-none!"
        />
        <Label htmlFor={`${intent}-agree`} className="items-start font-normal leading-relaxed">
          I understand this is a demonstration. Submitting does not contact Blork, does not create a commercial relationship, and does not transmit this note.
        </Label>
      </div>
      {errors.agree ? (
        <p id={`${intent}-agree-error`} className="text-sm text-signal" role="alert">
          {errors.agree}
        </p>
      ) : null}
      <BrandButton type="submit" tone="dark">
        {intent === "quote" ? "Submit quote request" : "Submit application"}
      </BrandButton>
    </form>
  );
}
