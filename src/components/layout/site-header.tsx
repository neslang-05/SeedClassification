import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { GoogleTranslate } from './google-translate';

interface SiteHeaderProps {
  isRootPage?: boolean;
}

export async function SiteHeader({ isRootPage = false }: SiteHeaderProps) {
  return (
    <header className="h-16 lg:h-20 border-b border-neutral-200 bg-white px-4 lg:px-8 flex items-center justify-between">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3">
        <div className="h-10 w-10 lg:h-12 lg:w-12 flex items-center justify-center bg-emerald-800 rounded-lg">
          <Leaf className="h-5 w-5 lg:h-6 lg:w-6 text-white" />
        </div>
        <span className="text-xl lg:text-2xl font-bold text-neutral-900 hidden sm:inline notranslate">
          AgriVerify
        </span>
      </Link>

      {/* Language and Navigation */}
      <div className="flex items-center gap-4 lg:gap-6">
        <GoogleTranslate />

        <Link 
          href="/about" 
          className="text-sm lg:text-base text-neutral-600 hover:text-neutral-900 font-medium"
        >
          About Us
        </Link>
      </div>
    </header>
  );
}
