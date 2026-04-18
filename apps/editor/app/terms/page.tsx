import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for this application.',
}

export default function TermsPage() {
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
            <span className="font-medium text-foreground">Terms of Service</span>
            <span className="text-muted-foreground">|</span>
            <Link
              className="text-muted-foreground transition-colors hover:text-foreground"
              href="/privacy"
            >
              Privacy Policy
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto max-w-3xl px-6 py-12">
        <article className="prose prose-neutral dark:prose-invert max-w-none">
          <h1 className="mb-2 font-bold text-3xl">Terms of Service</h1>
          <p className="mb-8 text-muted-foreground text-sm">
            Last updated: {new Date().getFullYear()}
          </p>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">1. Acceptance of Terms</h2>
            <p className="text-foreground/90 leading-relaxed">
              By accessing or using this application, you agree to be bound by these Terms of
              Service. If you do not agree to these terms, please do not use this application.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">2. The Editor</h2>
            <p className="text-foreground/90 leading-relaxed">
              This is a 3D building and floor plan editor that runs entirely in your browser.
              All project data is stored locally on your device by default. No account is
              required to use the core editing features.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">3. Acceptable Use</h2>
            <p className="text-foreground/90 leading-relaxed">You agree not to:</p>
            <ul className="list-disc space-y-2 pl-6 text-foreground/90">
              <li>Use this application for any unlawful purpose</li>
              <li>Attempt to reverse engineer or tamper with the application</li>
              <li>Use the application in any manner that could damage or impair its functionality</li>
            </ul>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">4. Your Content</h2>
            <p className="text-foreground/90 leading-relaxed">
              You retain full ownership of all content and projects you create using this
              application. Since data is stored locally in your browser, you have complete
              control over your files at all times.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">5. Disclaimer of Warranties</h2>
            <p className="text-foreground/90 leading-relaxed">
              This application is provided "as is" without warranty of any kind. We make no
              guarantees regarding availability, accuracy, or fitness for a particular purpose.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">6. Limitation of Liability</h2>
            <p className="text-foreground/90 leading-relaxed">
              To the fullest extent permitted by law, we shall not be liable for any indirect,
              incidental, special, or consequential damages arising from your use of this
              application.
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
              (MIT License, Copyright &copy; 2026 Pascal Group Inc.). The source code of
              this application is available under the MIT License.
            </p>
          </section>

          <section className="mb-8 space-y-4">
            <h2 className="font-semibold text-xl">8. Changes to Terms</h2>
            <p className="text-foreground/90 leading-relaxed">
              We reserve the right to update these Terms at any time. Continued use of the
              application after changes constitutes acceptance of the new terms.
            </p>
          </section>
        </article>
      </main>
    </div>
  )
}
