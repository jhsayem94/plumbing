"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const DRAFT_KEY = "lutonplumb:contact-draft";
const SUBMISSIONS_KEY = "lutonplumb:contact-submissions";

const initialState = {
  name: "",
  phone: "",
  email: "",
  message: ""
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [savedCount, setSavedCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const draft = window.localStorage.getItem(DRAFT_KEY);
    const submissions = JSON.parse(window.localStorage.getItem(SUBMISSIONS_KEY) || "[]");
    if (draft) {
      setForm(JSON.parse(draft));
    }
    setSavedCount(submissions.length);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
  }, [form]);

  function updateField(event) {
    const { name, value } = event.target;
    setSubmitted(false);
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const submissions = JSON.parse(window.localStorage.getItem(SUBMISSIONS_KEY) || "[]");
    const next = [{ ...form, createdAt: new Date().toISOString() }, ...submissions];
    window.localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(next));
    window.localStorage.removeItem(DRAFT_KEY);
    setForm(initialState);
    setSavedCount(next.length);
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-ink">
          Name *
          <Input name="name" placeholder="Your name" value={form.name} onChange={updateField} required />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          Phone
          <Input name="phone" placeholder="07XXX XXX XXX" value={form.phone} onChange={updateField} />
        </label>
      </div>
      <label className="block space-y-2 text-sm font-medium text-ink">
        Email *
        <Input name="email" type="email" placeholder="your@email.co.uk" value={form.email} onChange={updateField} required />
      </label>
      <label className="block space-y-2 text-sm font-medium text-ink">
        Message *
        <Textarea name="message" placeholder="How can we help you?" value={form.message} onChange={updateField} required />
      </label>
      <Button type="submit" className="w-full">
        Send Message
      </Button>
      <div className="text-sm text-slate-500">
        Draft saved in localStorage. Stored enquiries on this device: {savedCount}.
      </div>
      {submitted ? <div className="text-sm font-medium text-emerald-600">Message stored locally. You can connect this form to your API later.</div> : null}
    </form>
  );
}
