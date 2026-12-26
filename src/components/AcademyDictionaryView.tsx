import React, { useMemo, useState } from 'react';
import { Search, BookOpen, Filter, Bookmark, Info } from 'lucide-react';

type DictionaryCategory =
  | 'Core Concepts'
  | 'Crime Scene Science'
  | 'Evidence & Laboratory'
  | 'Biology & DNA'
  | 'Digital Forensics & OSINT'
  | 'Investigation & Intelligence'
  | 'Law, Ethics & Quality'
  | 'Pathology & Toxicology';

interface DictionaryEntry {
  term: string;
  category: DictionaryCategory;
  definition: string;
  example?: string;
  related?: string[];
}

const ENTRIES: DictionaryEntry[] = [
  { term: 'Accreditation', category: 'Law, Ethics & Quality', definition: 'Formal recognition by an authorised accreditation body that an organisation or conformity-assessment activity meets specified requirements. Accreditation is not the same as a course certificate, membership or general registration.' },
  { term: 'Accuracy', category: 'Evidence & Laboratory', definition: 'The closeness of a measured result to an accepted reference value. Accuracy is distinct from precision, which concerns the closeness of repeated results to one another.' },
  { term: 'Alibi', category: 'Investigation & Intelligence', definition: 'Information or evidence offered to show that a person was somewhere other than the relevant location at the time of an alleged event. An alibi must be investigated and assessed rather than accepted or rejected automatically.' },
  { term: 'Analysis', category: 'Core Concepts', definition: 'A systematic examination of information, observations or material to understand its components, patterns, properties or significance.' },
  { term: 'Anthropology (forensic)', category: 'Pathology & Toxicology', definition: 'The application of methods from biological anthropology to questions involving human skeletal remains, such as biological profile estimation, trauma assessment and identification support. Conclusions have limits and require appropriate expertise.' },
  { term: 'Apparatus', category: 'Evidence & Laboratory', definition: 'Equipment or an instrument used to perform a scientific, technical or measurement task in a laboratory or practical setting.' },
  { term: 'Audit trail', category: 'Law, Ethics & Quality', definition: 'A chronological record of actions, changes and access events that supports accountability and reconstruction of what happened to a record or system.' },
  { term: 'Autopsy (post-mortem examination)', category: 'Pathology & Toxicology', definition: 'A systematic medical examination of a deceased person to help establish identity, disease, injury and possible cause and manner of death. It is performed by appropriately authorised professionals under applicable law.' },
  { term: 'Biological evidence', category: 'Biology & DNA', definition: 'Material originating from a living organism that may be examined for biological characteristics. Examples can include blood, saliva, hair with suitable tissue, or other biological material. Presence does not by itself establish when or how it was deposited.' },
  { term: 'Biological profile', category: 'Pathology & Toxicology', definition: 'A set of estimated characteristics from skeletal remains, commonly including age range, sex estimation, stature and population-affinity assessment where scientifically appropriate. These are estimates, not necessarily unique identification.' },
  { term: 'Bloodstain pattern analysis', category: 'Crime Scene Science', definition: 'The examination and interpretation of bloodstain characteristics and distribution to assess possible mechanisms that produced the patterns. Conclusions depend on scene context, documentation, validated methods and careful consideration of limitations.' },
  { term: 'Calibration', category: 'Evidence & Laboratory', definition: 'A documented comparison between an instrument’s indication and reference standards under specified conditions, used to establish measurement relationships and uncertainty. Calibration is not necessarily the same as adjustment.' },
  { term: 'Case file', category: 'Investigation & Intelligence', definition: 'An organised collection of records relating to an investigation or matter, such as reports, statements, exhibits, notes, images and decisions, maintained under appropriate access and retention controls.' },
  { term: 'Chain of custody', category: 'Evidence & Laboratory', definition: 'A documented history of the possession, handling, transfer, storage and control of an item of evidence from collection or receipt through its final disposition.' },
  { term: 'Class characteristic', category: 'Evidence & Laboratory', definition: 'A feature shared by a group or category of objects or sources. A class characteristic may narrow possibilities but generally does not uniquely identify one source.' },
  { term: 'Contamination', category: 'Evidence & Laboratory', definition: 'The unwanted introduction, transfer or presence of material that may compromise an item, sample, examination or result. Prevention includes separation, clean working practices, suitable PPE and documentation.' },
  { term: 'Control sample', category: 'Evidence & Laboratory', definition: 'A sample or material used in a test or procedure to assess whether the process is operating as expected. The exact type and purpose depend on the method.' },
  { term: 'Crime scene', category: 'Crime Scene Science', definition: 'A location or connected set of locations relevant to an incident under investigation. A scene may be indoors, outdoors, digital or distributed across multiple places.' },
  { term: 'Crime scene reconstruction', category: 'Crime Scene Science', definition: 'A structured evaluation of physical findings, documented observations, statements and scientific principles to assess possible sequences or explanations of an event. Competing hypotheses and uncertainty must be considered.' },
  { term: 'Criminalistics', category: 'Core Concepts', definition: 'The application of physical and natural sciences to the recognition, examination, comparison and interpretation of physical evidence in legal investigations.' },
  { term: 'Cross-contamination', category: 'Evidence & Laboratory', definition: 'The transfer of material between samples, items, people or work areas, potentially creating misleading findings. It is controlled through separation, cleaning, packaging and documented handling.' },
  { term: 'Digital evidence', category: 'Digital Forensics & OSINT', definition: 'Information with potential investigative or evidential value that is stored, processed or transmitted in digital form, such as files, logs, messages or device data.' },
  { term: 'Digital forensics', category: 'Digital Forensics & OSINT', definition: 'The application of repeatable and documented methods to identify, preserve, acquire, examine, analyse and report digital data while maintaining integrity and respecting legal authority.' },
  { term: 'DNA (deoxyribonucleic acid)', category: 'Biology & DNA', definition: 'A molecule that carries genetic information in most living organisms. Forensic DNA methods examine selected genetic markers; results require statistical interpretation and contextual evaluation.' },
  { term: 'DNA profile', category: 'Biology & DNA', definition: 'A set of genetic marker results generated using a defined method. A profile may be compared with another profile, subject to quality, mixture, population-statistical and interpretation considerations.' },
  { term: 'Elimination sample', category: 'Biology & DNA', definition: 'A reference sample collected from a person known to have had legitimate access to a scene or item, to help assess whether a detected result may be explained by an expected contributor. Collection requires appropriate authority and consent or other lawful basis.' },
  { term: 'Evidence', category: 'Core Concepts', definition: 'Information or material that may support or challenge a proposition in an inquiry or legal proceeding. Its relevance, reliability, provenance and admissibility are separate questions.' },
  { term: 'Evidence continuity', category: 'Evidence & Laboratory', definition: 'The documented maintenance of an item’s identity, integrity, security and traceable handling throughout its lifecycle.' },
  { term: 'Exhibit', category: 'Evidence & Laboratory', definition: 'An item formally identified, labelled or produced for examination or consideration in an investigation or proceeding, according to the applicable procedure.' },
  { term: 'Fingerprint', category: 'Evidence & Laboratory', definition: 'The impression or image of friction-ridge skin from a finger. Fingerprint examination evaluates ridge detail and the quality and limitations of the available impression.' },
  { term: 'Forensic science', category: 'Core Concepts', definition: 'The application of scientific and technical knowledge, methods and reasoning to questions arising in law, investigations and the administration of justice.' },
  { term: 'Forensic toxicology', category: 'Pathology & Toxicology', definition: 'The application of toxicological science to investigate the presence, concentration, effects and significance of drugs, alcohol, poisons or other chemicals in biological or related samples.' },
  { term: 'Hypothesis', category: 'Core Concepts', definition: 'A proposed explanation or statement that can be examined against observations or evidence. A sound investigation considers alternative hypotheses and identifies what findings would support or weaken each.' },
  { term: 'Identification', category: 'Investigation & Intelligence', definition: 'The process of establishing the identity of a person, object, substance or data source using appropriate information and methods. The strength of an identification claim depends on the method and supporting evidence.' },
  { term: 'Impression evidence', category: 'Evidence & Laboratory', definition: 'Evidence created when an object or surface leaves a patterned mark on another surface, such as footwear impressions or toolmarks.' },
  { term: 'Integrity (data/evidence)', category: 'Digital Forensics & OSINT', definition: 'The condition of being complete and unaltered except for authorised, documented changes. Hash values can help detect changes to digital data but do not by themselves prove origin, truth or lawful handling.' },
  { term: 'Latent print', category: 'Evidence & Laboratory', definition: 'A friction-ridge impression that is not readily visible without suitable enhancement or imaging. Enhancement methods must be selected according to the substrate and subsequent examinations.' },
  { term: 'Locard’s exchange principle', category: 'Crime Scene Science', definition: 'A foundational concept that contact between people, objects or environments may result in material transfer. Transfer is not inevitable in every contact and does not, by itself, establish when, how or why contact occurred.' },
  { term: 'Measurement uncertainty', category: 'Evidence & Laboratory', definition: 'A parameter describing the dispersion of values that could reasonably be attributed to a measured quantity. Reporting uncertainty helps explain the limits of a measurement.' },
  { term: 'Metadata', category: 'Digital Forensics & OSINT', definition: 'Data describing other data, such as file creation or modification properties, device information, geolocation fields or message headers. Metadata can be altered, missing or interpreted incorrectly.' },
  { term: 'Mitochondrial DNA', category: 'Biology & DNA', definition: 'DNA found in mitochondria and generally inherited through the maternal line. It can be useful in some degraded or hair-shaft contexts, but it usually has less individualising power than a suitable nuclear DNA profile.' },
  { term: 'Modus operandi (MO)', category: 'Investigation & Intelligence', definition: 'A pattern of actions or methods used in carrying out an activity or offence. Similarity in MO may inform an inquiry but does not alone prove that the same person was responsible.' },
  { term: 'Observation', category: 'Core Concepts', definition: 'Information obtained through the senses or instruments and recorded as accurately as possible, distinguishing direct observation from interpretation or inference.' },
  { term: 'OSINT (open-source intelligence)', category: 'Digital Forensics & OSINT', definition: 'The structured collection and analysis of information from publicly available or otherwise lawfully accessible sources for a defined intelligence question. Public visibility does not remove privacy, safety, terms-of-use or legal obligations.' },
  { term: 'PCR (polymerase chain reaction)', category: 'Biology & DNA', definition: 'A laboratory technique used to amplify selected DNA regions, producing many copies from a starting template under controlled conditions.' },
  { term: 'Post-mortem interval (PMI)', category: 'Pathology & Toxicology', definition: 'An estimate of the time elapsed since death. Estimation relies on multiple contextual and scientific indicators and is affected by environmental conditions; it should not be presented as an exact time without justification.' },
  { term: 'Precision', category: 'Evidence & Laboratory', definition: 'The closeness of agreement among repeated measurements under specified conditions. High precision does not guarantee accuracy.' },
  { term: 'Preservation', category: 'Evidence & Laboratory', definition: 'Actions taken to protect an item or data from loss, alteration, contamination, damage or unauthorised access while maintaining a record of what was done.' },
  { term: 'Primary transfer', category: 'Crime Scene Science', definition: 'Direct transfer of material from its source to another person, object or surface during contact. Transfer interpretation must consider persistence, background presence and alternative routes.' },
  { term: 'Quality assurance', category: 'Law, Ethics & Quality', definition: 'Planned and systematic activities that provide confidence that processes and results meet defined quality requirements.' },
  { term: 'Quality control', category: 'Law, Ethics & Quality', definition: 'Operational checks and activities used to monitor whether a process or result meets specified requirements.' },
  { term: 'Questioned document', category: 'Evidence & Laboratory', definition: 'A document whose source, authorship, authenticity, content or production characteristics are disputed or require examination.' },
  { term: 'Reference sample', category: 'Evidence & Laboratory', definition: 'A sample of known or documented origin used for comparison or interpretation alongside questioned material. Its source and collection circumstances must be reliable.' },
  { term: 'Relevance', category: 'Law, Ethics & Quality', definition: 'The degree to which information tends to make a fact or proposition more or less likely. Legal relevance and admissibility are determined under applicable rules.' },
  { term: 'Scene log', category: 'Crime Scene Science', definition: 'A contemporaneous record of people entering or leaving a controlled scene, with relevant times, purposes and authorisation where required.' },
  { term: 'Secondary transfer', category: 'Crime Scene Science', definition: 'Transfer of material through an intermediate person or object rather than directly from the original source to the final recipient. It can complicate interpretation of trace findings.' },
  { term: 'Serology', category: 'Biology & DNA', definition: 'The study or testing of biological fluids and related markers. In forensic contexts, screening and confirmatory methods have different purposes and limitations.' },
  { term: 'Striation', category: 'Evidence & Laboratory', definition: 'A linear mark or series of marks produced by contact or movement between surfaces. Its interpretation depends on the mechanism, substrate and quality of the mark.' },
  { term: 'Trace evidence', category: 'Evidence & Laboratory', definition: 'Small-scale material that may be transferred during contact, such as fibres, glass fragments, paint, soil or particles. Its presence and significance require context-sensitive interpretation.' },
  { term: 'Toxicant', category: 'Pathology & Toxicology', definition: 'A chemical or substance capable of causing harmful biological effects. Whether exposure caused an effect depends on dose, route, timing, individual factors and other evidence.' },
  { term: 'Validation', category: 'Law, Ethics & Quality', definition: 'The process of demonstrating, through objective evidence, that a method is fit for its intended use under defined conditions.' },
  { term: 'Verification', category: 'Law, Ethics & Quality', definition: 'Confirmation, through objective evidence, that specified requirements have been fulfilled. In a laboratory context, verification may establish that a validated method performs as expected in a particular setting.' },
  { term: 'Victimology', category: 'Investigation & Intelligence', definition: 'The study of victims, victimisation and related social, behavioural and situational factors. It must be conducted ethically and without blaming victims.' },
];

const CATEGORIES: DictionaryCategory[] = [
  'Core Concepts', 'Crime Scene Science', 'Evidence & Laboratory', 'Biology & DNA',
  'Digital Forensics & OSINT', 'Investigation & Intelligence', 'Law, Ethics & Quality',
  'Pathology & Toxicology'
];

export const AcademyDictionaryView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<DictionaryCategory | 'All'>('All');
  const [letter, setLetter] = useState('All');
  const [expanded, setExpanded] = useState<string | null>(null);

  const letters = useMemo(() => ['All', ...Array.from(new Set(ENTRIES.map((entry) => entry.term[0].toUpperCase()))).sort()], []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENTRIES.filter((entry) => {
      const matchesCategory = category === 'All' || entry.category === category;
      const matchesLetter = letter === 'All' || entry.term.toUpperCase().startsWith(letter);
      const matchesQuery = !q || [entry.term, entry.definition, entry.example ?? '', ...(entry.related ?? []), entry.category].join(' ').toLowerCase().includes(q);
      return matchesCategory && matchesLetter && matchesQuery;
    });
  }, [query, category, letter]);

  return (
    <section className="space-y-6" aria-labelledby="academy-dictionary-title">
      <div className="bg-white border border-[#009EDB]/30 shadow-sm p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E7EB] pb-5">
          <div>
            <div className="flex items-center gap-2 text-[#009EDB] text-xs font-bold uppercase tracking-widest mb-2">
              <BookOpen className="w-4 h-4" /> ACADEMY LEARNING REFERENCE
            </div>
            <h2 id="academy-dictionary-title" className="text-2xl sm:text-3xl font-black text-[#222222]">CRIMIVEX Dictionary & Glossary</h2>
            <p className="text-sm text-slate-600 mt-2 max-w-3xl">A searchable reference for criminology, criminal justice, forensic science, investigation, laboratory practice, digital forensics and research terminology.</p>
          </div>
          <div className="bg-[#E5E7EB] border border-[#009EDB]/20 px-4 py-3 min-w-[135px]">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-600">Core terms</span>
            <div className="text-2xl font-black text-[#009EDB]">{ENTRIES.length}</div>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" aria-label="Search dictionary terms and definitions" placeholder="Search a term or definition (e.g. chain of custody, DNA, calibration)..." className="w-full border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm text-slate-900 outline-none focus:border-[#009EDB] focus:ring-2 focus:ring-[#009EDB]/15" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Filter className="w-4 h-4 text-[#009EDB]" />
          <select value={category} onChange={(event) => { setCategory(event.target.value as DictionaryCategory | 'All'); setLetter('All'); }} className="max-w-full border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800">
            <option value="All">All subject areas</option>
            {CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <span className="text-xs text-slate-500">Browse alphabetically:</span>
          {letters.map((item) => (
            <button key={item} type="button" onClick={() => setLetter(item)} aria-pressed={letter === item} className={`px-2.5 py-1.5 text-xs font-bold border ${letter === item ? 'bg-[#009EDB] text-white border-[#009EDB]' : 'bg-white text-slate-700 border-slate-300 hover:border-[#009EDB]'}`}>{item}</button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-600">
        <span>Showing <strong>{filtered.length}</strong> of {ENTRIES.length} terms</span>
        <button type="button" onClick={() => { setQuery(''); setCategory('All'); setLetter('All'); setExpanded(null); }} className="font-bold text-[#009EDB] hover:underline">Clear filters</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {filtered.map((entry) => {
          const open = expanded === entry.term;
          return (
            <article key={entry.term} className={`border p-4 transition ${open ? 'border-[#009EDB] bg-white shadow-sm' : 'border-slate-200 bg-white hover:border-[#009EDB]/60'}`}>
              <button type="button" aria-expanded={open} onClick={() => setExpanded(open ? null : entry.term)} className="w-full text-left flex items-start justify-between gap-3">
                <span>
                  <span className="block text-base font-bold text-[#009EDB]">{entry.term}</span>
                  <span className="inline-block mt-1 text-[10px] uppercase tracking-wide text-slate-600 bg-[#E5E7EB] px-2 py-1">{entry.category}</span>
                </span>
                <span className="text-xs text-[#D4AF37] font-black">{open ? '−' : '+'}</span>
              </button>
              {open && (
                <div className="mt-3 pt-3 border-t border-[#E5E7EB]">
                  <p className="text-sm leading-relaxed text-slate-700">{entry.definition}</p>
                  {entry.example && <p className="mt-2 text-xs text-slate-600"><strong>Example:</strong> {entry.example}</p>}
                  {entry.related?.length ? <p className="mt-2 text-xs text-slate-600"><strong>Related:</strong> {entry.related.join(', ')}</p> : null}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && <div className="bg-[#E5E7EB] border border-slate-300 p-8 text-center"><Info className="w-7 h-7 mx-auto text-[#009EDB] mb-2" /><p className="font-bold text-[#222222]">No matching dictionary terms</p><p className="text-sm text-slate-600 mt-1">Try another spelling, keyword or subject area.</p></div>}

      <div className="border-l-4 border-[#D4AF37] bg-[#E5E7EB]/70 p-4 text-xs text-slate-700 leading-relaxed">
        <strong>Academic use:</strong> Definitions are introductory learning aids, not legal advice, laboratory SOPs or operational instructions. Terminology can vary by jurisdiction, discipline and technical standard. Course textbooks, validated methods, applicable law and authoritative standards take precedence. Entries should be expanded and reviewed by subject specialists as the curriculum develops.
      </div>
    </section>
  );
};
