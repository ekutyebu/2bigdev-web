import Link from "next/link";
import { REPO_URL, STORE_URL } from "@/lib/github";
import ServiceStatus from "./ServiceStatus";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#120811]/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img src="/images/logo.jpg" alt="2BigDev" className="h-8 w-8 rounded-lg border border-white/20 object-cover" />
              <span className="text-base font-extrabold text-white">2BigDev</span>
            </div>
            <p className="text-xs leading-relaxed text-[#b8adb6]">
              Building private, open-source AI office tools — starting with LibreOffice AI Copilot and expanding toward a full AI-native office suite.
            </p>
            <ServiceStatus />
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">Product</h3>
            <ul className="space-y-2 text-xs text-[#b8adb6]">
              <li><Link href="/download" className="hover:text-[#ffd2c1]">Download Center</Link></li>
              <li><Link href="/roadmap" className="hover:text-[#ffd2c1]">Full-Suite Roadmap</Link></li>
              <li><Link href="/updates" className="hover:text-[#ffd2c1]">Live Updates &amp; Releases</Link></li>
              <li><a href={STORE_URL} target="_blank" rel="noreferrer" className="hover:text-[#ffd2c1]">LibreOffice Store</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">Resources &amp; Trust</h3>
            <ul className="space-y-2 text-xs text-[#b8adb6]">
              <li><Link href="/docs" className="hover:text-[#ffd2c1]">Documentation Hub</Link></li>
              <li><Link href="/trust" className="hover:text-[#ffd2c1]">Trust &amp; Zero-Knowledge</Link></li>
              <li><Link href="/company" className="hover:text-[#ffd2c1]">About 2BigDev</Link></li>
              <li><a href={`${REPO_URL}/blob/main/SECURITY.md`} target="_blank" rel="noreferrer" className="hover:text-[#ffd2c1]">Security Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">Community</h3>
            <ul className="space-y-2 text-xs text-[#b8adb6]">
              <li><Link href="/sponsors" className="hover:text-[#ffd2c1]">Sponsor 2BigDev</Link></li>
              <li><a href={REPO_URL} target="_blank" rel="noreferrer" className="hover:text-[#ffd2c1]">GitHub Repository</a></li>
              <li><a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer" className="hover:text-[#ffd2c1]">Report a Bug</a></li>
              <li><a href="https://opencollective.com/lo-ai-copilot" target="_blank" rel="noreferrer" className="hover:text-[#ffd2c1]">Open Collective</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9d919b] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} 2BigDev. Released under the MIT License.</p>
          <p>Ubuntu-inspired 3D Web App • AI-Assisted by Google Antigravity</p>
        </div>
      </div>
    </footer>
  );
}
