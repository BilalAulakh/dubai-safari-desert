import Link from "next/link";
import { Metadata } from "next";
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  ArrowLeft,
  Calendar,
  Users,
  MapPin,
  Clock,
  FileText,
} from "lucide-react";
import { getBookingByReference } from "@/lib/data/store";
import { formatDate, createWhatsAppUrl, toInternationalPhone } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/config/site";

interface ConfirmationPageProps {
  params: Promise<{ reference: string }>;
}

export const metadata: Metadata = {
  title: "Booking Request Received | Safari Dune Tours",
  description: "Your desert safari booking request has been received by our reservation team.",
  robots: { index: false, follow: false },
};

export default async function BookingConfirmationPage({ params }: ConfirmationPageProps) {
  const { reference } = await params;
  const booking = await getBookingByReference(reference);

  const whatsappMessage = SITE_CONFIG.whatsappTemplates.bookingConfirmation(
    reference,
    booking?.package_name || "Safari Package"
  );

  const whatsappUrl = createWhatsAppUrl(
    SITE_CONFIG.contact.whatsapp,
    whatsappMessage
  );

  return (
    <div className="bg-[#F7F6FB] dark:bg-[#17152E] text-[#17152E] dark:text-[#F7F6FB] min-h-[85vh] section flex items-center transition-colors duration-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-white dark:bg-[#1D1A3A] rounded-3xl p-6 sm:p-10 border border-[#5148E8]/25 shadow-2xl text-center">
          {/* Success Icon */}
          <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-500/20">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="inline-block px-3.5 py-1 rounded-full bg-[#5148E8]/15 text-[#4038C4] dark:text-[#D6B36A] border border-[#5148E8]/30 text-xs font-bold uppercase tracking-wider mb-2">
            Status: Request Received (Pending Review)
          </span>

          <h1 className="font-heading text-h1 font-extrabold text-[#17152E] dark:text-[#F7F6FB] tracking-tight">
            Booking Request Received
          </h1>

          <p className="mt-3 text-base text-[#5E5B75] dark:text-[#A6A3BE] max-w-xl mx-auto leading-relaxed">
            Thank you for choosing <strong>Safari Dune Tours</strong>. Your booking request has been received. Our team will contact you shortly to confirm availability and final details.
          </p>

          {/* Reference Badge */}
          <div className="my-8 p-4 rounded-2xl bg-[#5148E8]/10 border border-[#5148E8]/30 inline-block">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#4038C4] dark:text-[#D6B36A] block mb-1">
              Your Booking Reference
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold tabular-nums text-[#17152E] dark:text-white tracking-wider">
              {reference}
            </span>
          </div>

          {/* Booking Summary Card */}
          {booking && (
            <div className="text-left bg-[#F2F0F9] dark:bg-[#141228] p-6 rounded-2xl border border-[#5148E8]/20 mb-8 space-y-3 text-sm">
              <h3 className="font-heading font-bold text-[#17152E] dark:text-[#F7F6FB] text-base pb-2 border-b border-[#5148E8]/20 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#5148E8]" />
                <span>Tour Request Summary</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="text-xs text-[#5E5B75] dark:text-[#A6A3BE] block">Package:</span>
                  <span className="font-semibold text-[#17152E] dark:text-[#F7F6FB]">{booking.package_name}</span>
                </div>

                <div>
                  <span className="text-xs text-[#5E5B75] dark:text-[#A6A3BE] block">Customer Name:</span>
                  <span className="font-semibold text-[#17152E] dark:text-[#F7F6FB]">{booking.customer_name}</span>
                </div>

                <div>
                  <span className="text-xs text-[#5E5B75] dark:text-[#A6A3BE] block">Safari Date:</span>
                  <span className="font-semibold text-[#17152E] dark:text-[#F7F6FB] flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#5148E8]" />
                    {formatDate(booking.booking_date)}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-[#5E5B75] dark:text-[#A6A3BE] block">Party Size:</span>
                  <span className="font-semibold text-[#17152E] dark:text-[#F7F6FB] flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#5148E8]" />
                    {booking.adults} Adult{booking.adults > 1 ? "s" : ""}, {booking.children} Child{booking.children !== 1 ? "ren" : ""}
                  </span>
                </div>

                <div className="sm:col-span-2">
                  <span className="text-xs text-[#5E5B75] dark:text-[#A6A3BE] block">Pickup Location:</span>
                  <span className="font-semibold text-[#17152E] dark:text-[#F7F6FB] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#5148E8] shrink-0" />
                    {booking.pickup_location} {booking.hotel_name ? `(${booking.hotel_name})` : ""}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Action CTAs: WhatsApp & Call */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={`tel:${toInternationalPhone(SITE_CONFIG.contact.phone)}`}
              className="btn-outline w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 text-[#5148E8]" />
              <span>Call Us: {SITE_CONFIG.contact.phone}</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-[#5148E8]/15 dark:border-white/10">
            <Link
              href="/"
              className="link-arrow"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
