import Image from "next/image";
import clsx from "clsx";
import type { AuthView } from "@/features/auth/types";

type AuthBrandProps = {
  view: AuthView;
};

export function AuthBrand({ view }: AuthBrandProps) {
  return (
    <div
      className={clsx(
        "mb-11 flex w-[min(100%,503px)] items-center justify-center gap-[18px] md:gap-10",
        view === "login" && "md:mb-[86px]",
        view === "recovery" && "md:mb-24",
        view === "signup" && "mb-8 md:mb-8",
      )}
    >
      <Image
        className="h-[62px] w-[62px] md:h-[92px] md:w-[92px]"
        src="/assets/Imagologo_motion.svg"
        alt="Motion logo"
        width={92}
        height={92}
        priority
      />
      <div className="h-[52px] w-[2px] bg-[var(--motion-blue)] opacity-55 md:h-[90px]" />
      <strong className="text-[30px] font-bold leading-[1.22] text-[var(--motion-blue)] md:text-[50px]">
        Manager
      </strong>
    </div>
  );
}
