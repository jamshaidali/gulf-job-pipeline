import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create a Free Account | RateYourCV',
  description:
    'Create a free RateYourCV account to unlock all 500+ ATS-friendly resume templates, import existing PDF/DOCX CVs, and download watermark-free PDFs.',
  alternates: {
    canonical: '/register',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
