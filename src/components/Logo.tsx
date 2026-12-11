import Image from "next/image";

export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt="IMETS Medical School"
      width={1209}
      height={432}
      priority
      className={className}
    />
  );
}
