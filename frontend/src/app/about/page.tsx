import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { H2 } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'About RateYourCV | Free Resume Builder and ATS Checker',
  description:
    'What RateYourCV is, what it does and does not do: a free resume and CV builder with 500+ templates and an ATS resume checker that compares your resume with a job description.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <LegalPage
      title="About RateYourCV"
      updated={false}
      intro="RateYourCV is a free website for building resumes and CVs and for checking them against a job description. It is made for job seekers anywhere in the world."
    >
      <H2>What you can do here</H2>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <Link href="/builder" className="text-indigo-700 font-semibold hover:underline">Build a resume</Link> with a live preview, and
          download it as a PDF or an editable Word file.
        </li>
        <li>
          <Link href="/templates" className="text-indigo-700 font-semibold hover:underline">Choose from 500+ templates</Link>, from
          single-column layouts that are easy for software to read to designer layouts with an optional photo.
        </li>
        <li>
          <Link href="/ats-scanner" className="text-indigo-700 font-semibold hover:underline">Check a resume against a job posting</Link>{' '}
          to see which skills and keywords are missing and what to fix.
        </li>
        <li>
          Read the <Link href="/guides" className="text-indigo-700 font-semibold hover:underline">resume and CV guides</Link> on
          summaries, bullet points, skills, tailoring and more.
        </li>
      </ul>

      <H2>How the ATS checker works</H2>
      <p>
        An applicant tracking system (ATS) is software employers use to collect and search applications. Our checker compares the text of
        your resume with the text of one job description and gives a match estimate built from hard skills, keyword coverage, soft skills,
        experience level and formatting checks. The estimate is our own calculation. It is not a score from any employer. The guide{' '}
        <Link href="/guides/what-is-an-ats-score-and-how-to-improve-it" className="text-indigo-700 font-semibold hover:underline">
          What is an ATS score and how to improve it
        </Link>{' '}
        explains it in detail.
      </p>

      <H2>What RateYourCV does not do</H2>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>It does not promise interviews or job offers, and no template can guarantee how a particular employer&apos;s software will read a resume.</li>
        <li>It does not invent achievements for you. Its writing helpers use your own details, and they leave blanks for results only you can supply.</li>
        <li>It is not a recruitment agency and does not place people in jobs.</li>
      </ul>

      <H2>Cost</H2>
      <p>The service is free to use at the moment. If paid features are added later, the price will be shown clearly before anyone is asked to pay.</p>

      <H2>Your data</H2>
      <p>
        Read the <Link href="/privacy" className="text-indigo-700 font-semibold hover:underline">Privacy Policy</Link> to see what is
        collected and how resumes are handled, or <Link href="/contact" className="text-indigo-700 font-semibold hover:underline">contact us</Link>{' '}
        with questions.
      </p>
    </LegalPage>
  );
}
