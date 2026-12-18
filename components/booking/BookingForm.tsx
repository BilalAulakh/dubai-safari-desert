"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Calendar, Users, MapPin, Send, AlertCircle } from "lucide-react";
import { bookingSchema, BookingFormData } from "@/lib/validations/booking";
import { BookingPackageSummary, PickupLocation } from "@/types";
import { formatPrice, isPrivateVehiclePackage, PRIVATE_VEHICLE_CAPACITY } from "@/lib/utils";
import { useAppDispatch } from "@/lib/redux/hooks";
import { submitBookingRequest } from "@/lib/redux/slices/bookingsSlice";

interface BookingFormProps {
  packages: BookingPackageSummary[];
  pickupLocations: PickupLocation[];
  defaultPackageId?: string;
  defaultAdults?: number;
  defaultDate?: string;
}

export default function BookingForm({
  packages,
  pickupLocations,
  defaultPackageId,
  defaultAdults,
  defaultDate,
}: BookingFormProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // ?package= may carry a package id or its slug (links from a package page use the slug)
  const defaultPackage = defaultPackageId
    ? packages.find((p) => p.id === defaultPackageId || p.slug === defaultPackageId)
    : undefined;

  // Tomorrow's date as default min date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateString = tomorrow.toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      package_id: defaultPackage?.id || packages[0]?.id || "",
      customer_name: "",
      phone: "",
      email: "",
      company_website: "",
      booking_date: defaultDate && defaultDate >= minDateString ? defaultDate : minDateString,
      adults: defaultAdults && defaultAdults > 0 ? defaultAdults : 2,
      children: 0,
      pickup_location: pickupLocations[0]?.name || "Downtown Dubai (Burj Khalifa area)",
      hotel_name: "",
      special_requests: "",
    },
  });

  const selectedPackageId = watch("package_id");
  const selectedPackage = packages.find((p) => p.id === selectedPackageId);
  const adultsCount = watch("adults") || 1;
  const childrenCount = watch("children") || 0;
  const totalGuests = adultsCount + childrenCount;

  // Flexible group discount tier & private-vehicle calculation
  const isPrivateOnlyTour = selectedPackage ? isPrivateVehiclePackage(selectedPackage) : false;
  const isPerVehicle =
    !isPrivateOnlyTour &&
    Boolean(
      selectedPackage?.per_unit &&
        (selectedPackage.per_unit.toLowerCase().includes("buggy") ||
          selectedPackage.per_unit.toLowerCase().includes("quad") ||
          selectedPackage.per_unit.toLowerCase().includes("bike"))
    );

  let discountPercent = 0;
  if (!isPerVehicle && !isPrivateOnlyTour) {
    if (totalGuests >= 6) discountPercent = 15;
    else if (totalGuests >= 3) discountPercent = 10;
  } else if (isPerVehicle && adultsCount >= 3) {
    discountPercent = 10;
  }

  const privateVehiclesNeeded = isPrivateOnlyTour
    ? Math.max(1, Math.ceil(totalGuests / PRIVATE_VEHICLE_CAPACITY))
    : 0;

  const standardTotalAED = selectedPackage
    ? isPrivateOnlyTour
      ? selectedPackage.price * privateVehiclesNeeded
      : selectedPackage.price * adultsCount + selectedPackage.price * 0.7 * childrenCount
    : 0;

  const estimatedTotalAED = isPrivateOnlyTour
    ? standardTotalAED
    : Math.round(standardTotalAED * (1 - discountPercent / 100));
  const groupSavings = standardTotalAED - estimatedTotalAED;

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const actionResult = await dispatch(submitBookingRequest(data));
      if (submitBookingRequest.fulfilled.match(actionResult)) {
        router.push(`/booking/confirmation/${actionResult.payload.bookingReference}`);
      } else if (submitBookingRequest.rejected.match(actionResult)) {
        setSubmitError(actionResult.payload || "Failed to submit booking request. Please try again.");
        setIsSubmitting(false);
      }
    } catch (err) {
      setSubmitError(
        (err instanceof Error && err.message) || "An unexpected error occurred. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white dark:bg-[#1D1A3A] rounded-3xl p-7 sm:p-12 border border-[#5148E8]/20 shadow-2xl space-y-9 transition-colors duration-200"
      id="safari-booking-form"
    >
      {submitError && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Honeypot for spam bots: hidden from people and screen readers */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Company website
          <input type="text" tabIndex={-1} autoComplete="off" {...register("company_website")} />
        </label>
      </div>

      {/* 1. Safari Selection */}
      <div className="space-y-4">
        <h3 className="font-heading text-xl font-bold text-[#17152E] dark:text-[#F7F6FB] flex items-center gap-3 pb-3 border-b border-[#5148E8]/15">
          <span className="w-7 h-7 rounded-full bg-[#5148E8] text-white text-xs font-bold flex items-center justify-center shrink-0">
            1
          </span>
          <span>Choose Safari Package</span>
        </h3>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE] mb-2">
            Selected Safari Experience *
          </label>
          <select
            {...register("package_id")}
            className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/20 bg-[#F7F6FB]/60 dark:bg-[#17152E]/70 text-[#17152E] dark:text-[#F7F6FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all cursor-pointer"
          >
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id} className="bg-white dark:bg-[#17152E]">
                {pkg.name} — AED {pkg.price} {pkg.per_unit ? `(${pkg.per_unit})` : "/ guest"}
              </option>
            ))}
          </select>
          {errors.package_id && (
            <p className="mt-1.5 text-xs text-rose-500">{errors.package_id.message}</p>
          )}
        </div>
      </div>

      {/* 2. Date & Party Size */}
      <div className="space-y-4">
        <h3 className="font-heading text-xl font-bold text-[#17152E] dark:text-[#F7F6FB] flex items-center gap-3 pb-3 border-b border-[#5148E8]/15">
          <span className="w-7 h-7 rounded-full bg-[#5148E8] text-white text-xs font-bold flex items-center justify-center shrink-0">
            2
          </span>
          <span>Date & Number of Guests</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE] mb-2">
              Safari Date *
            </label>
            <input
              type="date"
              min={minDateString}
              {...register("booking_date")}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/20 bg-[#F7F6FB]/60 dark:bg-[#17152E]/70 text-[#17152E] dark:text-[#F7F6FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all"
            />
            {errors.booking_date && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.booking_date.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE] mb-2">
              Adults (Age 10+) *
            </label>
            <input
              type="number"
              min="1"
              max="50"
              {...register("adults", { valueAsNumber: true })}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/20 bg-[#F7F6FB]/60 dark:bg-[#17152E]/70 text-[#17152E] dark:text-[#F7F6FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all"
            />
            {errors.adults && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.adults.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE] mb-2">
              Children (Age 3-9)
            </label>
            <input
              type="number"
              min="0"
              max="30"
              {...register("children", { valueAsNumber: true })}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/20 bg-[#F7F6FB]/60 dark:bg-[#17152E]/70 text-[#17152E] dark:text-[#F7F6FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all"
            />
            {errors.children && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.children.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* 3. Customer Details */}
      <div className="space-y-4">
        <h3 className="font-heading text-xl font-bold text-[#17152E] dark:text-[#F7F6FB] flex items-center gap-3 pb-3 border-b border-[#5148E8]/15">
          <span className="w-7 h-7 rounded-full bg-[#5148E8] text-white text-xs font-bold flex items-center justify-center shrink-0">
            3
          </span>
          <span>Contact Information</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE] mb-2">
              Full Name *
            </label>
            <input
              type="text"
              placeholder="e.g. John Doe"
              {...register("customer_name")}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/20 bg-[#F7F6FB]/60 dark:bg-[#17152E]/70 text-[#17152E] dark:text-[#F7F6FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all"
            />
            {errors.customer_name && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.customer_name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE] mb-2">
              WhatsApp / Phone Number *
            </label>
            <input
              type="tel"
              placeholder="e.g. +971 50 123 4567"
              {...register("phone")}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/20 bg-[#F7F6FB]/60 dark:bg-[#17152E]/70 text-[#17152E] dark:text-[#F7F6FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all"
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.phone.message}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE] mb-2">
              Email Address *
            </label>
            <input
              type="email"
              placeholder="e.g. john@example.com"
              {...register("email")}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/20 bg-[#F7F6FB]/60 dark:bg-[#17152E]/70 text-[#17152E] dark:text-[#F7F6FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.email.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* 4. Pickup Location */}
      <div className="space-y-4">
        <h3 className="font-heading text-xl font-bold text-[#17152E] dark:text-[#F7F6FB] flex items-center gap-3 pb-3 border-b border-[#5148E8]/15">
          <span className="w-7 h-7 rounded-full bg-[#5148E8] text-white text-xs font-bold flex items-center justify-center shrink-0">
            4
          </span>
          <span>Pickup Details</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE] mb-2">
              Pickup Area in Dubai *
            </label>
            <select
              {...register("pickup_location")}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/20 bg-[#F7F6FB]/60 dark:bg-[#17152E]/70 text-[#17152E] dark:text-[#F7F6FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all cursor-pointer"
            >
              {pickupLocations.map((loc) => (
                <option key={loc.id} value={loc.name} className="bg-white dark:bg-[#17152E]">
                  {loc.name}
                </option>
              ))}
            </select>
            {errors.pickup_location && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.pickup_location.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE] mb-2">
              Hotel Name or Apartment Building
            </label>
            <input
              type="text"
              placeholder="e.g. Hilton Dubai Creek, Room 402"
              {...register("hotel_name")}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/20 bg-[#F7F6FB]/60 dark:bg-[#17152E]/70 text-[#17152E] dark:text-[#F7F6FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE] mb-2">
              Special Requests / Dietary Preferences (Optional)
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Vegetarian food preference, infant car seat, anniversary celebration."
              {...register("special_requests")}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/20 bg-[#F7F6FB]/60 dark:bg-[#17152E]/70 text-[#17152E] dark:text-[#F7F6FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all resize-none"
            />
          </div>
        </div>
      </div>

      {/* Summary Box & Submit Button */}
      <div className="p-7 rounded-2xl bg-[#F2F0F9] dark:bg-[#141228] border border-[#5148E8]/25 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5E5B75] dark:text-[#A6A3BE]">
            {isPrivateOnlyTour
              ? "Estimated Safari Total (Private 4×4 Vehicle)"
              : "Estimated Safari Total (Flexible Group Pricing)"}
          </span>
          <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
            {groupSavings > 0 && (
              <span className="text-sm font-bold text-gray-400 line-through">
                {formatPrice(standardTotalAED)}
              </span>
            )}
            <span className="font-heading text-2xl sm:text-3xl font-bold text-[#17152E] dark:text-[#F7F6FB]">
              {formatPrice(estimatedTotalAED)}
            </span>
            <span className="text-xs text-[#5E5B75] dark:text-[#A6A3BE]">
              {isPrivateOnlyTour
                ? `(${privateVehiclesNeeded} Private 4×4 ${privateVehiclesNeeded > 1 ? "Cars" : "Car"} · ${adultsCount} Adult${adultsCount > 1 ? "s" : ""}${childrenCount > 0 ? `, ${childrenCount} Child${childrenCount > 1 ? "ren" : ""}` : ""})`
                : `(${adultsCount} Adult${adultsCount > 1 ? "s" : ""}${childrenCount > 0 ? `, ${childrenCount} Child${childrenCount > 1 ? "ren" : ""}` : ""})`}
            </span>
          </div>

          {groupSavings > 0 && (
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider">
                Group Saver ({discountPercent}% OFF)
              </span>
              <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">
                You save {formatPrice(groupSavings)}!
              </span>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-gold w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          id="submit-booking-request-btn"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Booking Request</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
