import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { products, type Product } from '../data/products';
import { GitHubIcon } from './Icons';

function ProductPreview({ product }: { product: Product }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (product.screenshot && !imageFailed) {
    return (
      <a
        href={product.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-2xl border transition-colors hover:border-[var(--border-strong)]"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div
          aria-hidden="true"
          className="flex items-center justify-between border-b px-4 py-2.5 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--text-faint)' }}
        >
          <span className="truncate font-mono">{product.displayDomain}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </div>
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={product.screenshot.src}
            alt={product.screenshot.alt}
            width={product.screenshot.width}
            height={product.screenshot.height}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      </a>
    );
  }

  return (
    <a
      href={product.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex aspect-[16/10] flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-colors hover:border-[var(--border-strong)]"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
    >
      <div aria-hidden="true" className="flex items-center justify-between text-xs font-medium" style={{ color: 'var(--accent-text)' }}>
        <span>Live Product</span>
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </div>
      <div aria-hidden="true">
        <p className="font-display text-3xl font-bold sm:text-4xl" style={{ color: 'var(--text)' }}>
          {product.name}
        </p>
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          {product.displayDomain}
        </p>
      </div>
      <div aria-hidden="true" className="flex flex-wrap gap-2">
        {product.stack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded-full px-2.5 py-0.5 text-xs font-medium"
            style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
          >
            {tech}
          </span>
        ))}
      </div>
    </a>
  );
}

export function Products() {
  return (
    <section
      id="products"
      className="scroll-mt-20 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p
            className="text-sm font-semibold tracking-wide"
            style={{ color: 'var(--accent-text)' }}
          >
            Products
          </p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text)' }}
          >
            Apps I built and shipped
          </h2>
          <p className="mt-3 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-muted)' }}>
            Live tools designed, engineered, and maintained independently.
          </p>
        </div>

        <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-24">
          {products.map((product, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={product.id}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                  <ProductPreview product={product} />
                </div>

                <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-faint)' }}>
                    0{idx + 1} · Live Web App
                  </p>
                  <h3
                    className="font-display mt-2 text-2xl font-bold sm:text-3xl"
                    style={{ color: 'var(--text)' }}
                  >
                    {product.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {product.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {product.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm"
                        style={{ color: 'var(--text)' }}
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-text)' }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${product.name} technologies`}>
                    {product.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border px-2.5 py-1 text-xs font-medium"
                        style={{
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                    >
                      Open live app
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    {product.repoUrl && (
                      <a
                        href={product.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--bg-subtle)]"
                        style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                      >
                        <GitHubIcon className="h-4 w-4" />
                        Source code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
