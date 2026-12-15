import React from 'react';
import { BookOpen, ShieldCheck, LibraryBig, Mail, Phone, Globe } from 'lucide-react';

export const PublicationsView: React.FC = () => (
  <div className="space-y-6">
    <header className="rounded border border-[#009EDB]/30 bg-[#172B3D] p-6 text-white sm:p-8">
      <div className="flex items-center gap-4">
        <div className="grid h-14 w-14 place-items-center border border-[#D4AF37] text-[#D4AF37]"><LibraryBig className="h-7 w-7" /></div>
        <div><p className="text-[10px] font-black tracking-[.22em] text-[#D4AF37]">CRIMIVEX TECHNOLOGY • ACADEMIC PUBLISHING</p><h1 className="text-2xl font-black sm:text-3xl">CRIMIVEX Publications</h1><p className="mt-1 text-sm text-slate-200">Premium presentation · Free public access · Textbooks · Learning resources · Research publications</p></div>
      </div>
    </header>
    <section className="rounded border border-slate-200 bg-white p-5 text-slate-800 sm:p-7">
      <div className="flex items-center gap-2 text-[#009EDB]"><BookOpen className="h-5 w-5" /><h2 className="text-lg font-bold">Public catalogue</h2></div>
      <p className="mt-3 text-sm leading-6">This is the public catalogue for approved CRIMIVEX educational publications. Only works that have completed editorial, academic, copyright, privacy and publication checks will appear here.</p>
      <div className="mt-5 flex items-start gap-3 border border-amber-300 bg-amber-50 p-4 text-amber-900">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
        <div><p className="text-sm font-bold">No textbooks are currently listed as approved publications.</p><p className="mt-1 text-xs leading-5">Manuscripts in preparation or review are not presented as published books. This catalogue will display a title only after its publication status and rights checks have been verified.</p></div>
      </div>
      <p className="mt-5 text-xs text-slate-500">CRIMIVEX Academy is an independent educational initiative. Publication in this catalogue does not imply government accreditation or endorsement by an external institution.</p>
    </section>
  </div>
);
