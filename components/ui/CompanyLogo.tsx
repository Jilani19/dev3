"use client";

import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface CompanyLogoProps {
  slug: string;
  name: string;
  className?: string;
  size?: number;
  padding?: number;
}

export function CompanyLogo({ slug, name, className = "", size = 110, padding = 16 }: CompanyLogoProps) {
  const [error, setError] = useState(false);

  // Safely lowercase the slug for file matching
  const safeSlug = slug ? slug.toLowerCase() : '';
  const logoPath = `/assets/images/company/directory/${safeSlug}.png`;

  return (
    <div 
      className={`flex items-center justify-center bg-white/95 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] shrink-0 overflow-hidden ${className}`}
      style={{ width: `${size}px`, height: `${size}px`, padding: `${padding}px` }}
    >
      {!error && safeSlug ? (
        <img
          src={logoPath}
          alt={`${name} Logo`}
          className="w-full h-full object-contain"
          style={{ objectFit: 'contain' }}
          onError={() => setError(true)}
        />
      ) : (
        <Building2 size={Math.floor(size * 0.4)} className="text-slate-300" strokeWidth={1.5} />
      )}
    </div>
  );
}
