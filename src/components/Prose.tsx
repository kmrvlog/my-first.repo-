/** Renders trusted HTML from WordPress with typographic styles. */
export function Prose({ html, className = "" }: { html: string; className?: string }) {
  return <div className={`prose prose-slate max-w-none prose-a:text-brand-700 prose-headings:text-slate-900 ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
