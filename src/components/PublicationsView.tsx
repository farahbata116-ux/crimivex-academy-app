import React from 'react';
import { BookOpen, ExternalLink, Library, PenLine } from 'lucide-react';

const publications = [
  {
    title: 'JACAYLKII AAN MOODAY INUU WAARAYO',
    subtitle: 'Sheekooyin, maansooyin, oraahyo iyo milicsi nololeed',
    author: 'Farah Abdi Hassan',
    language: 'Somali',
    imprint: 'Lulu eBook listing; CRIMIVEX Publisher imprint not yet assigned',
    status: 'Published eBook',
    description: 'A Somali-language collection of stories, poetry, reflections and life observations.',
    link: null,
    linkLabel: null,
  },
  {
    title: 'The Leadership Record — Ali Ibrahim Roba',
    subtitle: 'Leadership profile and interview-based book project',
    author: 'Farah Abdi Hassan',
    language: 'English',
    imprint: 'Publication details to be confirmed',
    status: 'In development',
    description: 'A book project documenting leadership through interviews and translated accounts. Publication details are not yet confirmed.',
    link: null,
    linkLabel: null,
  },
];

export const PublicationsView: React.FC = () => (
  <section className="mx-auto max-w-6xl space-y-8 py-6">
    <header className="border-b border-cyan-500/30 pb-6">
      <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-cyan-400">
        <Library size={16} /> CRIMIVEX Academy Library
      </div>
      <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Books & Publications</h1>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
        A catalogue of books authored by Farah Abdi Hassan. Publication status and publisher details are shown transparently.
        CRIMIVEX Academy features these works; this listing does not imply that every title was published by CRIMIVEX.
      </p>
    </header>
    <div className="grid gap-5 md:grid-cols-2">
      {publications.map((book) => (
        <article key={book.title} className="flex flex-col border border-slate-700 bg-slate-950/70 p-5 shadow-xl">
          <div className="mb-4 flex h-36 items-center justify-center border border-cyan-500/20 bg-gradient-to-br from-slate-900 to-slate-800 text-cyan-400">
            <BookOpen size={42} strokeWidth={1.2} />
          </div>
          <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-cyan-300">
            <PenLine size={13} /> {book.status}
          </div>
          <h2 className="text-xl font-extrabold leading-snug text-white">{book.title}</h2>
          <p className="mt-2 text-sm italic text-slate-400">{book.subtitle}</p>
          <p className="mt-4 text-sm leading-6 text-slate-300">{book.description}</p>
          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-800 pt-4 text-xs">
            <div><dt className="text-slate-500">Author</dt><dd className="mt-1 font-semibold text-slate-200">{book.author}</dd></div>
            <div><dt className="text-slate-500">Language</dt><dd className="mt-1 font-semibold text-slate-200">{book.language}</dd></div>
            <div className="col-span-2"><dt className="text-slate-500">Publisher / imprint</dt><dd className="mt-1 font-semibold text-slate-200">{book.imprint}</dd></div>
          </dl>
          {book.link && (
            <a className="mt-5 inline-flex items-center gap-2 self-start text-xs font-bold uppercase tracking-wider text-cyan-300 hover:text-white" href={book.link} target="_blank" rel="noreferrer">
              {book.linkLabel} <ExternalLink size={13} />
            </a>
          )}
        </article>
      ))}
    </div>
    <p className="border-l-2 border-amber-400 bg-slate-900/70 p-4 text-xs leading-6 text-slate-400">
      Additional authored titles can be added after their exact titles, publication status, publisher and links are confirmed.
      Cover artwork and direct purchase links will be added only when verified.
    </p>
  </section>
);

export default PublicationsView;
