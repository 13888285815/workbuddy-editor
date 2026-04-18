import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for this application.',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-border border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <nav className="flex items-center gap-4 text-sm">
            <Link
              className="text-muted-foreground transition-colors hover:text-foreground"
              href="/"
            >
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link
              className="text-muted-foreground transition-colors hover:text-foreground"
              href="/terms"
            >
              Terms of Service
            </Link>
            <span className="text-muted-foreground">|</span>
            <span className="font-medium text-foreground">Privacy Policy</span>
          </nav>
        </div>
      </header>

      <main className="container mx-auto max-w-3xl px-6 py-12">
        <article className="prose prose-neutral dark:prose-invert max-w-none">
          <h1 className="mb-2 font-bold text-3xl">Privacy Policy</h1>
          <p className="mb-8 text-muted-foreground text-sm">
            Last updated: {new Date().getFullYear()}
          </p>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">1. Introduction</h2>
            <p className="text-foreground/90 leading-relaxed">
              This Privacy Policy describes how we collect, use, and protect your information
              when you use this application. By using this application, you agree to the
              collection and use of information in accordance with this policy.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">2. Information We Collect</h2>
            <p className="text-foreground/90 leading-relaxed">
              This editor operates primarily in your browser. Project data and assets are stored
              locally in your browser (localStorage and IndexedDB) by default. We do not
              automatically collect or transmit personal data without your knowledge.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">3. Local Data Storage</h2>
            <p className="text-foreground/90 leading-relaxed">
              All project files and assets you create are stored locally in your browser.
              You can clear this data at any time through your browser settings. We do not
              have access to your locally stored project data.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">4. Third-Party Services</h2>
            <p className="text-foreground/90 leading-relaxed">
              This application may use third-party services for optional features such as
              address search. Each service operates under its own privacy policy.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">5. Your Rights</h2>
            <p className="text-foreground/90 leading-relaxed">
              You have full control over your data. You may export or delete your project data
              at any time. Since data is stored locally in your browser, you can remove it
              directly through your browser settings.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">6. Contact</h2>
            <p className="text-foreground/90 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us through
              the repository issue tracker.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">7. Open Source Notice</h2>
            <p className="text-foreground/90 leading-relaxed">
              This application is built upon{' '}
              <a
                className="underline"
                href="https://github.com/pascalorg/editor"
                rel="noopener noreferrer"
                target="_blank"
              >
                Pascal Editor
              </a>{' '}
              (MIT License, Copyright &copy; 2026 Pascal Group Inc.) and is distributed under
              the same MIT License terms.
            </p>
          </section>
        </article>
      </main>
    </div>
  )
}
