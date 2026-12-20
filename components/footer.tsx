import { profileLinks } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0b1120] text-[#cbd5e1]">
      <div className="mx-auto flex max-w-[88rem] flex-col gap-4 px-5 py-9 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 xl:px-12">
        <div>
          <p className="font-medium text-[#f1f5f9]">
            © {new Date().getFullYear()} Ahmad Niknam · Regina, Saskatchewan
          </p>
          <p className="mt-1 text-[0.8125rem] text-[#94a3b8]">
            Information Security &amp; IT Systems Administrator · Cloud Security &amp; IT Governance · AZ-104
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-[0.8125rem] font-medium">
          <a
            href={profileLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#cbd5e1] transition hover:text-[#65bfaf] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf]"
          >
            LinkedIn
          </a>
          <a
            href={profileLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#cbd5e1] transition hover:text-[#65bfaf] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf]"
          >
            GitHub
          </a>
          <a
            href={profileLinks.email}
            className="text-[#cbd5e1] transition hover:text-[#65bfaf] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65bfaf]"
          >
            {profileLinks.emailLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
