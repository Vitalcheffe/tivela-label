import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-white">
      <div className="text-center">
        <div className="flex justify-center">
          <Logo />
        </div>
        <p className="text-6xl font-black tracking-tight mt-10">404</p>
        <p className="text-lg text-muted mt-4">
          This record doesn&apos;t exist.
        </p>
        <Link href="/" className="btn-outline mt-9">
          Back To The House
        </Link>
      </div>
    </div>
  );
}
