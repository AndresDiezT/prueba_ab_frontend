"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { APP_LINKS } from "@/lib/config";

const homeLinks = [
  { href: APP_LINKS.motion, label: "MONITORINGINNOVATION" },
  { href: APP_LINKS.gpsControl, label: "GPS CONTROL" },
  { href: APP_LINKS.frontendRepo, label: "Link repo front" },
  { href: APP_LINKS.backendRepo, label: "Link repo back" },
];

export function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(true);
  const isIntroVisible = showIntro && !shouldReduceMotion;

  useEffect(() => {
    if (shouldReduceMotion) return;

    const timer = window.setTimeout(() => {
      setShowIntro(false);
    }, 1650);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <main className="relative flex min-h-dvh overflow-hidden bg-white px-5 py-5 font-sans text-[var(--motion-blue)] md:min-h-screen md:px-8 md:py-6">
      <AnimatePresence>
        {isIntroVisible ? (
          <motion.div
            className="fixed inset-0 z-30 grid place-items-center bg-white"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.46, ease: "easeOut" }}
            aria-hidden
          >
            <motion.div className="grid place-items-center gap-7">
              <motion.div
                className="relative h-12 w-12"
                initial={{ opacity: 0, scale: 0.86 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.38, ease: "easeOut" }}
              >
                <Image src="/assets/Imagologo_motion.svg" alt="" fill priority />
              </motion.div>

              <motion.div
                className="relative aspect-[365/443] w-[min(48vw,300px)] min-w-[210px]"
                initial={{ opacity: 0, y: 34, scale: 0.94, filter: "blur(3px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, scale: 1.02, filter: "blur(2px)" }}
                transition={{ duration: 0.68, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  className="object-contain"
                  src="/assets/Telefono-01.png"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 300px, 48vw"
                  priority
                />
              </motion.div>

              <motion.div
                className="h-[3px] w-[min(44vw,260px)] overflow-hidden rounded-full bg-[#e8e8e8]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, delay: 0.24 }}
              >
                <motion.div
                  className="h-full rounded-full bg-[var(--motion-cyan)]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.05, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Image
        className="absolute left-[18px] top-[18px] z-10 h-8 w-auto md:left-[34px] md:top-[23px] md:h-10"
        src="/assets/Imagologo_motion.svg"
        alt="Motion"
        width={40}
        height={40}
        priority
      />

      <motion.div
        className="pointer-events-none absolute left-0 top-1/2 z-0 h-[180vmax] w-[180vmax] rounded-full bg-white shadow-[0_0_55px_20px_rgba(0,0,0,0.25)] will-change-transform"
        initial={{ x: shouldReduceMotion ? "72vw" : "112vw", y: "-50%" }}
        animate={
          shouldReduceMotion
            ? { x: "72vw", y: "-50%" }
            : { x: isIntroVisible ? "112vw" : "-70vw", y: "-50%" }
        }
        transition={{
          x: {
            duration: 8.5,
            ease: "linear",
            repeat: shouldReduceMotion || isIntroVisible ? 0 : Infinity,
            repeatDelay: 0,
          },
        }}
        aria-hidden
      />

      <motion.section
        className="relative z-[1] mx-auto grid min-h-[calc(100dvh-40px)] w-full max-w-[1260px] grid-rows-[1fr_auto] items-center pt-16 md:min-h-[calc(100vh-48px)] md:pt-0"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: isIntroVisible ? 0 : 1, y: isIntroVisible ? 18 : 0 }}
        transition={{ duration: 0.44, ease: "easeOut" }}
      >
        <Link
          className="group relative mx-auto grid w-full max-w-[760px] place-items-center outline-none"
          href="/dashboard"
          aria-label="Ir al dashboard de vehículos"
        >
          <h1 className="sr-only">Bienvenido a Monitoring Innovation</h1>
          <motion.span
            className="absolute left-1/2 top-1/2 z-0 w-[min(92vw,820px)] -translate-x-1/2 -translate-y-1/2 text-center text-[clamp(2rem,7.2vw,4.75rem)] font-bold uppercase leading-[0.95] tracking-normal text-[var(--motion-blue)]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
            aria-hidden
          >
            Bienvenido a
          </motion.span>

          <motion.div
            className="relative z-10 aspect-[365/443] w-[min(66vw,430px)] min-w-[260px] md:w-[430px]"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <Image
              className="object-contain transition duration-300 group-hover:scale-[1.02]"
              src="/assets/Telefono-01.png"
              alt=""
              fill
              sizes="(min-width: 768px) 430px, 66vw"
              priority
            />
          </motion.div>

          <motion.span
            className="absolute left-1/2 top-[calc(50%+3.1rem)] z-20 w-[min(92vw,820px)] -translate-x-1/2 -translate-y-1/2 text-center text-[clamp(1.55rem,4.8vw,3.5rem)] font-bold uppercase leading-[0.95] tracking-normal text-[var(--motion-blue)]"
            style={{ WebkitTextStroke: "2px white", paintOrder: "stroke fill" }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
            aria-hidden
          >
            Monitoring Innovation
          </motion.span>
        </Link>

        <nav
          className="grid gap-4 pb-6 text-center text-xs font-medium text-[var(--motion-cyan)] sm:grid-cols-2 md:grid-cols-4 md:pb-9 md:text-[13px]"
          aria-label="Enlaces principales"
        >
          {homeLinks.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.28 + index * 0.04 }}
            >
              <HomeLink href={item.href}>{item.label}</HomeLink>
            </motion.div>
          ))}
        </nav>
      </motion.section>
    </main>
  );
}

function HomeLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const disabled = href === "#";

  return (
    <Link
      className="inline-flex min-h-10 items-center justify-center transition hover:text-[var(--motion-blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--motion-cyan)]"
      href={href}
      target={disabled ? undefined : "_blank"}
      title={disabled ? "Configura este enlace en src/lib/config.ts" : undefined}
      aria-disabled={disabled}
      onClick={(event) => {
        if (disabled) event.preventDefault();
      }}
    >
      {children}
    </Link>
  );
}
