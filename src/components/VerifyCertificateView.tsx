
import React, { useState } from 'react';
import {
  Award,
  Search,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Download,
  FileText,
  Lock,
  Calendar,
  User,
  Info,
  Database
} from 'lucide-react';

/**
 * CRIMIVEX ACADEMY
 * Certificate Verification Interface
 *
 * Purpose:
 * - Provide a certificate ID lookup interface.
 * - Display records held in the local demonstration registry.
 * - Distinguish demonstration records from authenticated credentials.
 * - Export displayed record metadata as JSON.
 *
 * IMPORTANT:
 * This version uses local demonstration data only.
 * It does not connect to a live database, validate digital
 * signatures, or provide cryptographic authentication.
 * Production verification requires a secure backend registry.
 */

interface CertificateRecord {
  certId: string;
  studentName: string;
  courseCode: string;
  courseTitle: string;
  issueDate: string;
  instructor: string;
  instructorTitle: string;
  grade: string;
  modulesCompleted: number;
  recordType: 'DEMONSTRATION';
  verificationStatus: 'NOT INDEPENDENTLY VERIFIED';
}

const sampleCertificates: Record<string, CertificateRecord> = {
  'CRIM-101-VX': {
    certId: 'CRIM-101-VX',
    studentName: 'Farah Abdi Hassan',
    courseCode: 'CRIM101',
    courseTitle: 'Introduction to Criminology and Criminal Justice',
    issueDate: 'August 04, 2026',
    instructor: 'Farah Abdi Hassan',
    instructorTitle: 'Founder & Lead Instructor, CRIMIVEX Academy',
    grade: 'Distinction (100% Score)',
    modulesCompleted: 4,
    recordType: 'DEMONSTRATION',
    verificationStatus: 'NOT INDEPENDENTLY VERIFIED'
  },
  'CRIM-2026-8891': {
    certId: 'CRIM-2026-8891',
    studentName: 'Alex Mercer',
    courseCode: 'CSI-102',
    courseTitle: 'Crime Scene Investigation & Forensic Evidence Preservation',
    issueDate: 'July 18, 2026',
    instructor: 'Farah Abdi Hassan',
    instructorTitle: 'Founder & Lead Instructor, CRIMIVEX Academy',
    grade: 'High Distinction',
    modulesCompleted: 3,
    recordType: 'DEMONSTRATION',
    verificationStatus: 'NOT INDEPENDENTLY VERIFIED'
  },
  'CYBER-2026-9041': {
    certId: 'CYBER-2026-9041',
    studentName: 'Sophia Chen',
    courseCode: 'CYBER201',
    courseTitle: 'Introduction to Digital Forensics & OSINT Intelligence',
    issueDate: 'June 30, 2026',
    instructor: 'Farah Abdi Hassan',
    instructorTitle: 'Founder & Lead Instructor, CRIMIVEX Academy',
    grade: 'Pass with Merit',
    modulesCompleted: 3,
    recordType: 'DEMONSTRATION',
    verificationStatus: 'NOT INDEPENDENTLY VERIFIED'
  }
};

export const VerifyCertificateView: React.FC = () => {
  const [certIdInput, setCertIdInput] = useState('CRIM-101-VX');
  const [searchResult, setSearchResult] =
    useState<CertificateRecord | null>(sampleCertificates['CRIM-101-VX']);
  const [hasSearched, setHasSearched] = useState(true);

  /**
   * Search the local demonstration registry.
   * Unknown certificate IDs are never automatically approved.
   */
  const handleVerify = (e?: React.FormEvent) => {
    e?.preventDefault();

    const cleaned = certIdInput.trim().toUpperCase();

    if (!cleaned) {
      setSearchResult(null);
      setHasSearched(true);
      return;
    }

    const record = sampleCertificates[cleaned] || null;

    setSearchResult(record);
    setHasSearched(true);
  };

  /**
   * Export the selected record as a JSON file.
   * The exported file identifies its demonstration status.
   */
  const handleExport = () => {
    if (!searchResult) return;

    const exportData = {
      registry: 'CRIMIVEX Academy',
      documentType: 'Certificate Record Metadata',
      record: searchResult,
      verification: {
        status: 'DEMONSTRATION RECORD',
        independentlyAuthenticated: false,
        liveRegistryConnected: false,
        cryptographicSignatureValidated: false
      },
      exportedAt: new Date().toISOString(),
      disclaimer:
        'This export contains demonstration data and is not proof of an independently authenticated certificate.'
    };

    const blob = new Blob(
      [JSON.stringify(exportData, null, 2)],
      { type: 'application/json' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `${searchResult.certId}-demo-record.json`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const selectSample = (id: string) => {
    setCertIdInput(id);
    setSearchResult(sampleCertificates[id]);
    setHasSearched(true);
  };

  return (
    <div className="space-y-10 animate-fadeIn">

      {/* PAGE HEADER */}
      <section className="bg-[#111111] border border-white/10 p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between gap-6">

          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest mb-3">
              <ShieldCheck className="w-4 h-4" />
              CERTIFICATE REGISTRY
            </div>

            <h1 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
              Certificate Verification System
            </h1>

            <p className="text-zinc-400 text-sm mt-3 max-w-2xl leading-relaxed">
              A certificate lookup interface designed to help users
              locate certificate records issued within the CRIMIVEX
              Academy learning environment.
            </p>
          </div>

          <div className="bg-zinc-900 border border-amber-500/30 p-4 min-w-[170px]">
            <span className="text-zinc-500 text-[10px] uppercase font-mono block">
              Registry Environment
            </span>
            <span className="text-amber-400 font-bold text-xs block mt-2">
              DEMONSTRATION
            </span>
            <span className="text-zinc-500 text-[10px] block mt-1">
              Local sample records
            </span>
          </div>

        </div>
      </section>

      {/* IMPORTANT REGISTRY NOTICE */}
      <section className="bg-amber-950/20 border border-amber-500/30 p-4 flex gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />

        <div>
          <h2 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
            Demonstration Environment Notice
          </h2>

          <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
            This version operates using locally stored sample records.
            Results demonstrate the interface and lookup workflow only.
            They do not establish the authenticity of an issued
            certificate or independently confirm a learner's identity.
          </p>
        </div>
      </section>

      {/* SEARCH INTERFACE */}
      <section className="bg-[#111111] border border-white/10 p-6 md:p-8 space-y-6">

        <div>
          <h2 className="text-white font-bold uppercase text-sm tracking-wider">
            Search Certificate Registry
          </h2>

          <p className="text-zinc-500 text-xs mt-2">
            Enter a certificate identification number to search
            available demonstration records.
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-4 max-w-2xl">

          <label className="block text-xs font-mono font-bold text-zinc-300 uppercase">
            Certificate Identification Number
          </label>

          <div className="flex flex-col sm:flex-row gap-3">

            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />

              <input
                type="text"
                value={certIdInput}
                onChange={(e) => setCertIdInput(e.target.value)}
                placeholder="ENTER CERTIFICATE ID"
                aria-label="Certificate identification number"
                className="w-full bg-zinc-900 border border-white/20 pl-10 pr-4 py-3 text-xs font-mono text-white uppercase focus:outline-none focus:border-cyan-500"
              />
            </div>

            <button
              type="submit"
              className="bg-cyan-700 hover:bg-cyan-600 text-white font-bold text-xs uppercase tracking-widest px-7 py-3 transition flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Search Registry
            </button>

          </div>
        </form>

        {/* SAMPLE RECORDS */}
        <div className="border-t border-white/10 pt-5 space-y-3">

          <p className="text-[10px] text-zinc-500 font-mono font-bold uppercase">
            Available demonstration IDs
          </p>

          <div className="flex flex-wrap gap-2">
            {Object.keys(sampleCertificates).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => selectSample(id)}
                className="bg-zinc-900 border border-white/10 hover:border-cyan-500 px-3 py-2 text-[10px] font-mono font-bold text-zinc-300 transition"
              >
                {id}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* SEARCH RESULTS */}
      {hasSearched && (
        <section>

          {searchResult ? (

            <div className="bg-[#111111] border border-amber-500/40 p-6 md:p-8 space-y-7">

              {/* RESULT STATUS */}
              <div className="flex flex-col sm:flex-row justify-between gap-4 border-b border-white/10 pb-6">

                <div className="flex gap-3 items-center">
                  <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/40 flex items-center justify-center">
                    <Database className="w-6 h-6 text-amber-400" />
                  </div>

                  <div>
                    <span className="text-[10px] text-amber-400 font-mono uppercase font-bold">
                      Registry Lookup Result
                    </span>

                    <h2 className="text-lg md:text-xl font-black text-white uppercase">
                      Demonstration Record Found
                    </h2>
                  </div>
                </div>

                <div className="border border-amber-500/30 bg-amber-950/20 px-4 py-2">
                  <span className="text-[9px] text-zinc-400 uppercase block">
                    Authentication Status
                  </span>

                  <span className="text-amber-400 text-xs font-bold">
                    NOT INDEPENDENTLY VERIFIED
                  </span>
                </div>

              </div>

              {/* CERTIFICATE PREVIEW */}
              <div className="bg-[#0B0C0E] border-2 border-cyan-500/30 p-5 md:p-8 space-y-7">

                {/* BRAND HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-5 border-b border-cyan-500/30 pb-6">

                  <div className="flex gap-3 items-center">
                    <div className="w-12 h-12 bg-cyan-950 border border-cyan-500 flex items-center justify-center">
                      <Award className="w-7 h-7 text-cyan-400" />
                    </div>

                    <div>
                      <h3 className="text-xl md:text-2xl font-black text-white uppercase">
                        CRIMIVEX<span className="text-cyan-400">.</span> ACADEMY
                      </h3>

                      <p className="text-[9px] text-cyan-400 font-mono uppercase tracking-widest mt-1">
                        Learn. Investigate. Lead.
                      </p>
                    </div>
                  </div>

                  <div className="md:text-right">
                    <span className="text-[9px] text-zinc-500 block uppercase">
                      Certificate Reference
                    </span>

                    <span className="text-cyan-400 font-mono font-bold text-sm">
                      {searchResult.certId}
                    </span>
                  </div>

                </div>

                {/* DEMONSTRATION WATERMARK */}
                <div className="text-center border border-amber-500/30 bg-amber-950/20 p-3">
                  <span className="text-amber-400 font-black text-xs tracking-widest uppercase">
                    Demonstration Certificate Preview
                  </span>
                </div>

                {/* CERTIFICATE DETAILS */}
                <div className="text-center space-y-5 py-7 bg-zinc-950 border border-zinc-800 px-4">

                  <p className="text-[10px] text-zinc-400 uppercase tracking-widest">
                    Sample Certificate Record
                  </p>

                  <div className="flex justify-center">
                    <User className="w-7 h-7 text-cyan-400" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase">
                    {searchResult.studentName}
                  </h3>

                  <p className="text-xs text-zinc-400 uppercase">
                    Associated course record
                  </p>

                  <h4 className="text-lg font-bold text-cyan-300 uppercase max-w-2xl mx-auto">
                    {searchResult.courseTitle}
                  </h4>

                </div>

                {/* METADATA */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 bg-zinc-950 border border-white/10 p-5">

                  <div>
                    <FileText className="w-4 h-4 text-cyan-400 mb-2" />
                    <span className="text-[9px] text-zinc-500 block uppercase">
                      Course Code
                    </span>
                    <span className="text-xs text-white font-bold">
                      {searchResult.courseCode}
                    </span>
                  </div>

                  <div>
                    <Calendar className="w-4 h-4 text-cyan-400 mb-2" />
                    <span className="text-[9px] text-zinc-500 block uppercase">
                      Issue Date
                    </span>
                    <span className="text-xs text-white font-bold">
                      {searchResult.issueDate}
                    </span>
                  </div>

                  <div>
                    <Award className="w-4 h-4 text-cyan-400 mb-2" />
                    <span className="text-[9px] text-zinc-500 block uppercase">
                      Grade
                    </span>
                    <span className="text-xs text-white font-bold">
                      {searchResult.grade}
                    </span>
                  </div>

                  <div>
                    <Database className="w-4 h-4 text-cyan-400 mb-2" />
                    <span className="text-[9px] text-zinc-500 block uppercase">
                      Modules
                    </span>
                    <span className="text-xs text-white font-bold">
                      {searchResult.modulesCompleted}
                    </span>
                  </div>

                </div>

                {/* INSTRUCTOR DETAILS */}
                <div className="border-t border-cyan-500/30 pt-6">

                  <p className="text-[9px] text-zinc-500 uppercase font-mono mb-3">
                    Associated Academy Instructor
                  </p>

                  <p className="text-white font-bold">
                    {searchResult.instructor}
                  </p>

                  <p className="text-[10px] text-cyan-400 uppercase mt-1">
                    {searchResult.instructorTitle}
                  </p>

                </div>

                {/* DISCLAIMER */}
                <div className="border-t border-white/10 pt-5 space-y-2">

                  <p className="text-[10px] text-zinc-300 font-bold uppercase">
                    Verification and Recognition Notice
                  </p>

                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    This interface displays demonstration registry data.
                    A displayed record is not independent evidence of
                    certificate issuance, learner identity, academic
                    achievement, or institutional accreditation.
                    Independent verification requires confirmation
                    against an authorized production registry.
                  </p>

                  <p className="text-[9px] text-zinc-500">
                    CRIMIVEX Academy | Independent educational initiative
                  </p>

                </div>

              </div>

              {/* EXPORT */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

                <div>
                  <p className="text-[10px] text-amber-400 font-bold uppercase">
                    Demonstration Registry Entry
                  </p>

                  <p className="text-[10px] text-zinc-500 mt-1">
                    Export contains sample metadata only.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleExport}
                  className="bg-zinc-900 border border-cyan-500/40 hover:border-cyan-400 text-cyan-400 px-5 py-3 text-xs font-bold uppercase flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Export JSON Record
                </button>

              </div>

            </div>

          ) : (

            /* RECORD NOT FOUND */
            <div className="bg-[#111111] border border-red-500/40 p-8 text-center space-y-4">

              <XCircle className="w-12 h-12 text-red-500 mx-auto" />

              <h3 className="text-lg font-black text-white uppercase">
                No Matching Record Found
              </h3>

              <p className="text-xs text-zinc-400 max-w-lg mx-auto leading-relaxed">
                No matching certificate ID was found in the available
                local demonstration registry. This result does not
                establish whether a certificate exists elsewhere.
                Check the entered identification number or contact
                the Academy for further assistance.
              </p>

            </div>

          )}

        </section>
      )}

      {/* SYSTEM CAPABILITIES */}
      <section className="bg-[#111111] border border-white/10 p-6 space-y-5">

        <h2 className="text-white font-bold text-sm uppercase tracking-wider">
          Registry Interface Capabilities
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">

          <div className="space-y-2">
            <Search className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xs font-bold text-white">
              Certificate Lookup
            </h3>
            <p className="text-[10px] text-zinc-500 leading-relaxed">
              Searches available local certificate demonstration records.
            </p>
          </div>

          <div className="space-y-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xs font-bold text-white">
              Record Preview
            </h3>
            <p className="text-[10px] text-zinc-500 leading-relaxed">
              Displays certificate reference numbers and associated metadata.
            </p>
          </div>

          <div className="space-y-2">
            <Download className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xs font-bold text-white">
              JSON Export
            </h3>
            <p className="text-[10px] text-zinc-500 leading-relaxed">
              Downloads the selected demonstration record as a JSON file.
            </p>
          </div>

          <div className="space-y-2">
            <Lock className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xs font-bold text-white">
              Verification Transparency
            </h3>
            <p className="text-[10px] text-zinc-500 leading-relaxed">
              Clearly distinguishes local demonstration data from independently authenticated credentials.
            </p>
          </div>

          <div className="space-y-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xs font-bold text-white">
              Authentication Readiness
            </h3>
            <p className="text-[10px] text-zinc-500 leading-relaxed">
              Provides an interface foundation for future secure backend integration.
            </p>
          </div>

          <div className="space-y-2">
            <Database className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xs font-bold text-white">
              Registry Architecture
            </h3>
            <p className="text-[10px] text-zinc-500 leading-relaxed">
              Demonstrates a structured certificate lookup workflow.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};
