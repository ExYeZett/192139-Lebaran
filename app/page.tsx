"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Envelope } from "@/components/envelope";
import { Typewriter } from "@/components/typewriter";
import { Confetti } from "@/components/confetti";
import { FloatingKetupats } from "@/components/ketupat";
import { FloatingDecorations } from "@/components/decorations";
import { Button } from "@/components/ui/button";

const MESSAGE = `Halloo Suci, ih gak kerasa ya udah lebaran aja :)

Minal aidin wal faizin, taqabbalallahu minna wa minkum. happy Idul Fitri yaa. makasih banget udah nemenin gw di bulan Ramadan kali ini. bulan puasa jadi terasa jauh lebih berwarna dan lebih berarti karena ada lu. apalagi ini pertama kalinya gw ngerasain lebaran 'bareng' lu, jadi rasanya spesial banget buat gw.

THR-nya jangan lupa ya kak hehehe. tapi kalau gak berupa uang juga gapapa kok... mungkin cukup ditemenin lu di samping gw aja, selalu.

Jujur, sekarang gw jauh lebih bahagia karena ada lu. dan di momen lebaran ini, gw juga mau minta maaf kalau selama ini ada kata-kata atau sikap gw yang pernah nyakitin hati lu, walaupun gak sengaja. maaf juga kalau ada hal-hal yang bikin lu kecewa, termasuk soal kemarin, waktu gw nolak ajakan main dari lu. gw tahu mungkin itu bikin perasaan lu gak enak, dan gw beneran minta maaf buat itu.

Maaf juga kalau sejauh ini gw masih belum jadi seseorang yang paling pas buat lu. tapi satu hal yang pengen gw usahain terus adalah: gw bakal selalu coba ada buat lu, nemenin lu, dan bikin lu ngerasa kalau lu gak sendiri.

Buat sekarang, gw cuma bisa ngedoain yang terbaik buat lu dari jauh yaa. semoga lebaran lu dipenuhi banyak senyum, tawa, kebahagiaan, dan tentunya THR yang banyaaak. siapa tahu nanti bisa traktir gw, kan? hehehe.

Tapi yang paling penting, gw harap lu selalu bahagia, ya. jaga diri baik-baik, tetap sehat, tetap aman, dan semoga hari-hari lu selalu dipenuhi hal-hal baik.

Happy lebaran ya, Suci.

-ExYeZet`;

const THANK_YOU_MESSAGE = `makasih yaa udah buka dan baca semuanya. semoga apa yang gw sampaikan bisa nyampe ke hati lu. happy lebaran sekali lagi, Suci :)`;

type PageState = "envelope" | "message" | "thankyou";

export default function Home() {
  const [pageState, setPageState] = useState<PageState>("envelope");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [messageComplete, setMessageComplete] = useState(false);

  const handleEnvelopeClick = useCallback(() => {
    if (!envelopeOpen) {
      setEnvelopeOpen(true);
      setTimeout(() => {
        setShowConfetti(true);
        setTimeout(() => {
          setPageState("message");
        }, 1000);
      }, 900);
    }
  }, [envelopeOpen]);

  const handleMessageComplete = useCallback(() => {
    setMessageComplete(true);
  }, []);

  const goToThankYou = useCallback(() => {
    setPageState("thankyou");
  }, []);

  const goBackToMessage = useCallback(() => {
    setPageState("envelope");
    setEnvelopeOpen(false);
    setShowConfetti(false);
    setMessageComplete(false);
  }, []);

  return (
    <main className="min-h-screen min-h-dvh relative overflow-x-hidden">
      {/* Beautiful gradient background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse at 30% 20%, oklch(0.92 0.04 145 / 0.6) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, oklch(0.90 0.06 85 / 0.4) 0%, transparent 50%),
            linear-gradient(180deg, oklch(0.98 0.02 145) 0%, oklch(0.96 0.025 145) 50%, oklch(0.94 0.03 90 / 0.3) 100%)
          `
        }}
      />

      {/* Decorations */}
      <FloatingKetupats />
      <FloatingDecorations />

      {/* Confetti */}
      <Confetti isActive={showConfetti} />

      {/* Content */}
      <div className="relative z-10 min-h-screen min-h-dvh flex flex-col items-center justify-center px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {/* Envelope View */}
          {pageState === "envelope" && (
            <motion.div
              key="envelope"
              className="flex flex-col items-center gap-6 md:gap-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Header */}
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <h1 className="text-3xl md:text-4xl font-serif text-primary mb-3 tracking-wide">
                    Surat Lebaran
                  </h1>
                </motion.div>
                <motion.p 
                  className="text-sm md:text-base text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  untuk seseorang yang spesial...
                </motion.p>
                <motion.div 
                  className="flex items-center justify-center gap-2 mt-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <SmallStar className="w-3 h-3 text-accent" />
                  <span className="text-xs text-muted-foreground/70">Idul Fitri 1447 H</span>
                  <SmallStar className="w-3 h-3 text-accent" />
                </motion.div>
              </motion.div>

              {/* Envelope */}
              <Envelope isOpen={envelopeOpen} onClick={handleEnvelopeClick} />

              {/* Button */}
              {!envelopeOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  <Button
                    onClick={handleEnvelopeClick}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base md:text-lg rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 font-medium group"
                  >
                    <HeartIcon className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    Buka Pesan
                    <motion.span
                      className="ml-2"
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRightIcon className="w-4 h-4" />
                    </motion.span>
                  </Button>
                </motion.div>
              )}

              {/* Opening text */}
              {envelopeOpen && (
                <motion.p
                  className="text-muted-foreground text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  membuka surat untukmu...
                </motion.p>
              )}
            </motion.div>
          )}

          {/* Message View */}
          {pageState === "message" && (
            <motion.div
              key="message"
              className="w-full max-w-2xl mx-auto px-2"
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: -50 }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Letter Card */}
              <motion.div
                className="bg-card/95 backdrop-blur-md rounded-3xl shadow-2xl border border-primary/10 overflow-hidden"
                initial={{ y: 60 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.2, duration: 0.7, type: "spring", damping: 20 }}
              >
                {/* Decorative top border */}
                <div className="h-1.5 bg-gradient-to-r from-primary/20 via-primary/60 to-primary/20" />
                
                <div className="p-6 md:p-10">
                  {/* Letter Header */}
                  <div className="flex items-center justify-center mb-6">
                    <motion.div 
                      className="flex items-center gap-3"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    >
                      <StarIcon className="w-5 h-5 text-accent" />
                      <span className="text-xl md:text-2xl font-serif text-primary">
                        Untuk Suci
                      </span>
                      <StarIcon className="w-5 h-5 text-accent" />
                    </motion.div>
                  </div>

                  {/* Decorative line */}
                  <motion.div 
                    className="w-32 h-px mx-auto mb-8"
                    style={{ background: "linear-gradient(to right, transparent, oklch(0.55 0.15 145 / 0.4), transparent)" }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.6, duration: 0.7 }}
                  />

                  {/* Message Content */}
                  <div className="text-foreground leading-[1.85] text-base md:text-lg">
                    <Typewriter 
                      text={MESSAGE} 
                      speed={22}
                      onComplete={handleMessageComplete}
                      className="whitespace-pre-wrap"
                    />
                  </div>

                  {/* Continue Button */}
                  <AnimatePresence>
                    {messageComplete && (
                      <motion.div
                        className="mt-10 flex justify-center"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                      >
                        <Button
                          onClick={goToThankYou}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base md:text-lg rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 font-medium group"
                        >
                          Lanjut
                          <motion.span
                            className="ml-2"
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1.2, repeat: Infinity }}
                          >
                            <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                          </motion.span>
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Decorative bottom */}
                <div className="px-6 pb-6 flex items-center justify-center gap-4 text-primary/30">
                  <KetupatSmall className="w-5 h-5" />
                  <StarSmall className="w-4 h-4" />
                  <MoonSmall className="w-4 h-4" />
                  <StarSmall className="w-4 h-4" />
                  <KetupatSmall className="w-5 h-5" />
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Thank You View */}
          {pageState === "thankyou" && (
            <motion.div
              key="thankyou"
              className="w-full max-w-lg mx-auto text-center px-4"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Big Heart with glow */}
              <motion.div
                className="mb-8 relative"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 180 }}
              >
                {/* Heart glow */}
                <motion.div
                  className="absolute inset-0 blur-2xl rounded-full"
                  style={{ background: "radial-gradient(circle, oklch(0.55 0.15 145 / 0.3) 0%, transparent 70%)" }}
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  animate={{ 
                    scale: [1, 1.08, 1],
                  }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <BigHeartIcon className="w-28 h-28 md:w-36 md:h-36 text-primary mx-auto relative z-10 drop-shadow-lg" />
                </motion.div>
              </motion.div>

              {/* Thank You Card */}
              <motion.div
                className="bg-card/95 backdrop-blur-md rounded-3xl shadow-2xl border border-primary/10 overflow-hidden"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                {/* Decorative top border */}
                <div className="h-1.5 bg-gradient-to-r from-accent/20 via-primary/50 to-accent/20" />
                
                <div className="p-8 md:p-10">
                  <motion.h2
                    className="text-2xl md:text-3xl font-serif text-primary mb-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    Terima Kasih, Suci
                  </motion.h2>

                  <motion.div 
                    className="w-20 h-px mx-auto mb-6"
                    style={{ background: "linear-gradient(to right, transparent, oklch(0.55 0.15 145 / 0.4), transparent)" }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                  />

                  <motion.p
                    className="text-foreground leading-relaxed text-base md:text-lg mb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  >
                    {THANK_YOU_MESSAGE}
                  </motion.p>

                  {/* Decorative elements */}
                  <motion.div 
                    className="flex items-center justify-center gap-3 mb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    <SmallStar className="w-4 h-4 text-accent" />
                    <KetupatSmall className="w-5 h-5 text-primary/40" />
                    <MoonSmall className="w-5 h-5 text-accent" />
                    <KetupatSmall className="w-5 h-5 text-primary/40" />
                    <SmallStar className="w-4 h-4 text-accent" />
                  </motion.div>

                  {/* Back Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                  >
                    <Button
                      onClick={goBackToMessage}
                      variant="outline"
                      className="border-primary/30 text-primary hover:bg-primary/5 hover:border-primary/50 px-8 py-6 text-base md:text-lg rounded-full transition-all duration-300 font-medium group"
                    >
                      <ArrowLeftIcon className="w-5 h-5 mr-2 group-hover:-translate-x-0.5 transition-transform" />
                      Balik ke Pesan
                    </Button>
                  </motion.div>
                </div>
              </motion.div>

              {/* Footer greeting */}
              <motion.div
                className="mt-8 space-y-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <p className="text-muted-foreground text-sm">
                  Selamat Hari Raya Idul Fitri 1447 H
                </p>
                <div className="flex items-center justify-center gap-2">
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <HeartIcon className="w-3 h-3 text-primary/40" />
                  </motion.span>
                  <span className="text-xs text-muted-foreground/60">dengan cinta</span>
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    <HeartIcon className="w-3 h-3 text-primary/40" />
                  </motion.span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

// Icon Components
function HeartIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function BigHeartIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  );
}

function SmallStar({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  );
}

function StarSmall({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

function MoonSmall({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function KetupatSmall({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2L20 12L12 22L4 12L12 2Z" />
    </svg>
  );
}
