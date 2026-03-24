"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import "react-day-picker/dist/style.css";

const bookingSchema = z.object({
  service: z.string().min(1, { message: "Please select a service" }),
  stylist: z.string().min(1, { message: "Please select a stylist" }),
  date: z.date({ message: "Please select a date" }),
  time: z.string().min(1, { message: "Please select a time" }),
});

type BookingData = z.infer<typeof bookingSchema>;

export default function Booking() {
  const [step, setStep] = useState(1);
  const { control, handleSubmit, watch, setValue } = useForm<BookingData>({
    resolver: zodResolver(bookingSchema),
  });

  const watchAll = watch();

  const services = ["Signature Haircut", "Balayage & Color", "Radiance Facial", "Luxury Manicure", "Bridal Styling"];
  const stylists = ["Aurélie Dubois", "Jean-Paul Renard", "Céline Laurent"];
  const times = ["10:00 AM", "11:30 AM", "01:00 PM", "03:30 PM", "05:00 PM"];

  const nextStep = () => setStep((s) => Math.min(4, s + 1));
  const prevStep = () => setStep((s) => Math.max(1, s - 1));

  const onSubmit = (data: BookingData) => {
    console.log("Booking Confirmed:", data);
    alert("Session requested. We will confirm shortly!");
    setStep(1); // Reset form
  };

  const variants = {
    enter: { opacity: 0, scale: 0.95 },
    center: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  };

  return (
    <section id="booking" className="w-full bg-charcoal text-cream py-16 md:py-32 px-4 md:px-6 flex justify-center z-20 relative">
      <div className="max-w-4xl w-full border border-gold/20 bg-charcoal/50 backdrop-blur-xl p-6 md:p-16 rounded-2xl shadow-2xl">
        <div className="text-center mb-8 md:mb-12">
          <span className="text-gold tracking-widest uppercase text-xs font-bold mb-4 block">Reservation</span>
          <h2 className="text-3xl md:text-5xl font-display">Secure Your Session</h2>
          <div className="flex gap-2 justify-center mt-6 md:mt-8 max-w-xs mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={`h-1 flex-1 transition-colors duration-500 ${step >= i ? "bg-gold" : "bg-white/10"}`} />
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="min-h-[400px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="flex flex-col gap-4">
                <h3 className="text-xl font-display text-gold mb-4 text-center">Select a Service</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((s) => (
                     <button
                       key={s}
                       type="button"
                       onClick={() => { setValue("service", s); setTimeout(nextStep, 150); }}
                       className={`p-6 border text-left transition-all duration-300 magnetic rounded-lg ${watchAll.service === s ? "border-gold bg-gold/10" : "border-white/10 hover:border-gold/50"}`}
                     >
                       <span className="font-display text-2xl">{s}</span>
                     </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="flex flex-col gap-4">
                <h3 className="text-xl font-display text-gold mb-4 text-center">Choose an Artisan</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {stylists.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => { setValue("stylist", s); setTimeout(nextStep, 150); }}
                      className={`p-6 border text-left transition-all duration-300 magnetic rounded-lg ${watchAll.stylist === s ? "border-gold bg-gold/10" : "border-white/10 hover:border-gold/50"}`}
                    >
                      <span className="font-display text-2xl">{s}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="flex flex-col md:flex-row gap-6 md:gap-8 justify-center items-center md:items-start">
                <div className="flex-1 flex flex-col items-center max-w-full">
                   <h3 className="text-xl font-display text-gold mb-4 md:mb-6">Select Date</h3>
                   <div className="bg-white/5 p-2 md:p-4 rounded-2xl border border-white/10 max-w-full overflow-x-auto">
                     <Controller
                       control={control}
                       name="date"
                       render={({ field }) => (
                         <DayPicker 
                           mode="single" 
                           selected={field.value} 
                           onSelect={field.onChange} 
                           className="text-cream"
                           modifiersClassNames={{ selected: "bg-gold text-charcoal font-bold" }}
                         />
                       )}
                     />
                   </div>
                </div>
                <div className="flex-1 w-full mt-6 md:mt-0">
                   <h3 className="text-xl font-display text-gold mb-4 md:mb-6 text-center">Select Time</h3>
                   <div className="grid grid-cols-2 gap-2 md:gap-3">
                     {times.map((t) => (
                       <button
                         key={t}
                         type="button"
                         onClick={() => setValue("time", t)}
                         className={`p-4 border text-center transition-colors duration-300 rounded-lg magnetic font-light tracking-wider ${watchAll.time === t ? "border-gold bg-gold text-charcoal font-bold" : "border-white/10 hover:border-gold/50"}`}
                       >
                         {t}
                       </button>
                     ))}
                   </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="flex flex-col items-center text-center py-6 md:py-10 gap-6 md:gap-8">
                <h3 className="text-2xl md:text-3xl font-display text-gold">Review Reservation</h3>
                <div className="flex flex-col gap-4 text-sm md:text-lg text-cream/80 font-light border border-white/10 bg-white/5 p-6 md:p-8 rounded-2xl w-full max-w-md">
                  <div className="flex justify-between border-b border-white/10 pb-4">
                    <span className="uppercase text-xs tracking-widest text-gold font-bold">Service</span>
                    <span className="font-display">{watchAll.service}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-4">
                    <span className="uppercase text-xs tracking-widest text-gold font-bold">Artisan</span>
                    <span className="font-display">{watchAll.stylist}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="uppercase text-xs tracking-widest text-gold font-bold">Date</span>
                    <span className="font-display">{watchAll.date ? format(watchAll.date, "PP") : ""} — {watchAll.time}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-12 pt-8 border-t border-white/10 items-center">
            {step > 1 ? (
              <button type="button" onClick={prevStep} className="px-6 py-2 text-cream/50 hover:text-gold magnetic transition-colors uppercase text-xs tracking-widest font-bold">
                Back
              </button>
            ) : <div />}
            
            {step < 4 ? (
              <button 
                type="button" 
                onClick={nextStep} 
                disabled={
                  (step === 1 && !watchAll.service) || 
                  (step === 2 && !watchAll.stylist) || 
                  (step === 3 && (!watchAll.date || !watchAll.time))
                }
                className="px-8 py-3 bg-white/10 hover:bg-gold hover:text-charcoal transition-colors disabled:opacity-20 disabled:cursor-not-allowed uppercase text-xs tracking-widest font-bold magnetic rounded-md"
              >
                Continue
              </button>
            ) : (
              <button type="submit" className="px-10 py-4 bg-gold text-charcoal font-bold tracking-widest uppercase text-xs magnetic transition-colors hover:bg-cream rounded-md flex gap-2 items-center">
                Confirm Booking
              </button>
            )}
          </div>
        </form>
      </div>
      
      {/* Some dark CSS overrides for React DayPicker just for the component scope */}
      <style dangerouslySetInnerHTML={{__html: `
        .rdp { --rdp-cell-size: 36px; --rdp-accent-color: var(--color-gold); --rdp-background-color: rgba(255,255,255,0.1); margin: 0; }
        @media (min-width: 768px) { .rdp { --rdp-cell-size: 40px; } }
        .rdp-day_selected { background-color: var(--color-gold) !important; color: var(--color-charcoal) !important; }
        .rdp-day:hover:not(.rdp-day_selected) { background-color: rgba(201, 169, 110, 0.2); }
        .rdp-button:focus_visible:not([disabled]) { box-shadow: none; border: 1px solid var(--color-gold); }
      `}} />
    </section>
  );
}
