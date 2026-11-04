import { SiteLayout } from '@/shared/layouts/site-layout';
import { ConfessionForm } from '../components/confession-form';
import { ConfessionsHero } from '../components/confessions-hero';
import { ConfessionsFaq } from '../components/confessions-faq';
import { ComposerDecoration } from '../components/composer-decoration';

export function ConfessionsHomePage() {
  return (
    <SiteLayout skipTo='confession-content' skipLabel='Đến form gửi confession'>
      <main>
        <ConfessionsHero />
        <section id='share' className='share-section' aria-label='Gửi confession'>
          <div className='composer-area'>
            <ComposerDecoration />
            <ConfessionForm />
          </div>
        </section>
        <ConfessionsFaq />
      </main>
    </SiteLayout>
  );
}
