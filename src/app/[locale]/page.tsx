"use client"
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function IndexPage() {
  const t = useTranslations('IndexPage');
  const [openBrokenLink, setOpenBrokenLink] = useState(false);
  const [openDisfunctionalLink, setOpenFunctionalLink] = useState(false);
  return <div className='flex gap-10'>
    <div className='flex flex-col gap-2'>
      <h1 className='text-2xl font-bold'>{t('title')}</h1>
      <button onClick={() => setOpenBrokenLink(prev => !prev)}>Open broken link</button>
      <button onClick={() => setOpenFunctionalLink(prev => !prev)}>Open disfunctional link</button>
    </div>
    {openBrokenLink && <Link
      href={{
        pathname: "/images/[id]",
        params: {
          id: 32
        }
      }}
      className='text-red-500'>This link crashes the page</Link>}
    {openDisfunctionalLink &&
      <Link
        // @ts-expect-error 
        href="/images/32"
        className='text-green-500'>This link works but does not go to the right localized pathname</Link>}

  </div>
}
