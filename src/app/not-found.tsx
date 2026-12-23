import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-dvh flex items-center justify-center px-6 bg-[#FBF7F2] text-[#1C1614]">
      <div className="max-w-sm text-center space-y-4">
        <p className="text-xs uppercase tracking-[0.28em] text-[#5E1722] font-semibold">Utsav</p>
        <h1 className="font-royal-display text-4xl font-semibold">Invitation not found</h1>
        <p className="text-sm text-[#5C504B] leading-relaxed">
          This link may have changed or the couple may have unpublished it temporarily.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
          <Link
            href="/i/vaibhav-and-khushi"
            className="min-h-[44px] px-5 rounded-full bg-[#5E1722] text-[#FBF5E9] text-sm font-medium inline-flex items-center justify-center"
          >
            View Demo Invite
          </Link>
          <Link
            href="/"
            className="min-h-[44px] px-5 rounded-full border border-[#5E1722]/30 text-[#5E1722] text-sm font-medium inline-flex items-center justify-center"
          >
            Back Home
          </Link>
        </div>
      </div>
    </main>
  );
}
