"use client";

import React, { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { submitEnquiryAction } from "@/actions/enquiry";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters."),
  phone: z.string().min(10, "Please enter a valid 10-digit phone number."),
  email: z.string().email("Please enter a valid email address."),
  project: z.string().min(1, "Please select preferred configuration."),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function EnquiryForm({ defaultProject = "2 BHK Apartment" }: { defaultProject?: string }) {
  const [isPending, startTransition] = useTransition();
  const [serverFeedback, setServerFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      project: defaultProject,
    },
  });

  const onSubmit = (data: FormValues) => {
    setServerFeedback(null);
    startTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("phone", data.phone);
      formData.append("email", data.email);
      formData.append("project", data.project || "");
      formData.append("message", data.message || "Request Callback for Narsingi Luxury Apartments");

      const res = await submitEnquiryAction(null, formData);
      setServerFeedback(res);
      if (res.success) {
        reset();
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {serverFeedback && (
        <div
          className={`p-4 rounded-lg flex items-start gap-3 text-sm ${
            serverFeedback.success
              ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300"
              : "bg-rose-500/10 border border-rose-500/30 text-rose-300"
          }`}
        >
          {serverFeedback.success ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          )}
          <span>{serverFeedback.message}</span>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
          Name *
        </label>
        <input
          {...register("name")}
          type="text"
          placeholder="e.g. Ramesh Kumar"
          className="w-full px-4 py-3 rounded-lg bg-stone-900 border border-stone-800 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors text-sm"
        />
        {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
            Phone Number *
          </label>
          <input
            {...register("phone")}
            type="tel"
            placeholder="9848448474"
            className="w-full px-4 py-3 rounded-lg bg-stone-900 border border-stone-800 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors text-sm"
          />
          {errors.phone && <p className="text-xs text-rose-400 mt-1">{errors.phone.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
            Email *
          </label>
          <input
            {...register("email")}
            type="email"
            placeholder="ramesh@example.com"
            className="w-full px-4 py-3 rounded-lg bg-stone-900 border border-stone-800 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors text-sm"
          />
          {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
          Preferred Configuration *
        </label>
        <select
          {...register("project")}
          className="w-full px-4 py-3 rounded-lg bg-stone-900 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500 transition-colors text-sm"
        >
          <option value="2 BHK Apartment">2 BHK Luxury Apartment (1,200 – 1,450 Sq. Ft.)</option>
          <option value="3 BHK Apartment">3 BHK Premium Residence (1,550 – 1,750 Sq. Ft.)</option>
          <option value="Both 2 & 3 BHK">Explore Both 2 BHK & 3 BHK Options</option>
        </select>
        {errors.project && <p className="text-xs text-rose-400 mt-1">{errors.project.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1.5">
          Message / Notes (Optional)
        </label>
        <textarea
          {...register("message")}
          rows={3}
          placeholder="I would like to schedule a site visit or get detailed pricing for Narsingi project..."
          className="w-full px-4 py-3 rounded-lg bg-stone-900 border border-stone-800 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors text-sm"
        ></textarea>
      </div>

      <Button
        type="submit"
        disabled={isPending}
        variant="secondary"
        className="w-full py-4 rounded-lg text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2"
      >
        {isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-stone-950" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <span>REQUEST A CALLBACK</span>
            <Send className="w-4 h-4 text-stone-950" />
          </>
        )}
      </Button>
    </form>
  );
}
