import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 -mt-16">
      <div className="text-center">
        <p className="wordmark text-5xl font-bold">TIVELA</p>
        <p className="font-display italic text-xl text-[#8f8f98] mt-6">
          This record doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 px-7 py-3.5 rounded-full border border-[rgba(201,162,39,0.35)] text-[#e3c566] text-sm tracking-wide hover:bg-[rgba(201,162,39,0.08)] transition"
        >
          Back to the house
        </Link>
      </div>
    </div>
  );
}
