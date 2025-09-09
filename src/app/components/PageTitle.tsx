// src/app/components/PageTitle.tsx

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Breadcrumb {
  href: string;
  label: string;
}

interface PageTitleProps {
  title: string;
  breadcrumbs: Breadcrumb[];
}

export default function PageTitle({ title, breadcrumbs }: PageTitleProps) {
  return (
    <section className="bg-gray-100 py-8 px-4">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{title}</h1>
        <nav className="text-sm font-medium text-gray-500 flex items-center">
          {breadcrumbs.map((crumb, index) => (
            <div key={index} className="flex items-center">
              <Link href={crumb.href} className="hover:text-[#1ABC9C]">
                {crumb.label}
              </Link>
              {index < breadcrumbs.length - 1 && <ChevronRight size={16} className="mx-1" />}
            </div>
          ))}
        </nav>
      </div>
    </section>
  );
}