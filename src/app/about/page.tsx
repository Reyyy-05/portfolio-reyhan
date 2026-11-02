'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PhotoTilt } from '@/components/PhotoTilt';
import { useLocale } from '@/context/LocaleContext';
import {
  PROFILE,
  AWARDS_AND_PUBLICATIONS,
  EXPERIENCES,
} from '@/data/portfolio';

type RepoFilter = 'all' | 'featured' | 'web' | 'mobile' | 'iot-data';

export default function AboutPage() {
  const { locale } = useLocale();
  const [repoFilter, setRepoFilter] = useState<RepoFilter>('all');

  const filteredRepos = PROFILE.repositoryArchive.filter((repo) => {
    if (repoFilter === 'all') return true;
    if (repoFilter === 'featured') return Boolean(repo.featured);
    if (repoFilter === 'mobile') {
      return ['BioLearn', 'masjidflow', 'KafeBilyarApp'].includes(repo.name);
    }
    if (repoFilter === 'iot-data') {
      return [
        'StatProv',
        'property-price-dashboard',
        'SignToVoice',
        'bantech',
      ].includes(repo.name);
    }
    return [
      'kai-sipkp',
      'imgnconsept-katalog',
      'adhimix-portal',
      'kairav.studio',
      'pico-calc',
      'kalkulator-ahliwaris',
      'Pupukku',
      'SmartRoutine',
      'Sistem-informasi-desa',
    ].includes(repo.name);
  });

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pt-12 pb-24 sm:px-6 md:pt-20 lg:px-8">
      {/* 1. UNIFIED EDITORIAL BAND + BODY CARD */}
      <div>
        <header className="ab-band">
          <PhotoTilt sound variant="about">
            <div className="ab-pc-frame">
              <img
                alt={`Photo of ${PROFILE.fullName}`}
                width={960}
                height={1200}
                decoding="async"
                className="ab-pc-photo"
                src={PROFILE.profilePhoto}
              />
              <span aria-hidden="true" className="ab-pc-glare" />
            </div>

            <div className="ab-pc-chip">
              <span className="ab-pc-logo">
                <img
                  alt=""
                  aria-hidden="true"
                  width={36}
                  height={36}
                  decoding="async"
                  className="size-full object-contain p-0.5"
                  src={PROFILE.education.logo}
                />
              </span>
              <span>UNU Yogyakarta</span>
            </div>

            <span
              role="img"
              aria-label={PROFILE.domicile[locale]}
              title={`${PROFILE.domicile[locale]} · ${PROFILE.origin[locale]}`}
              className="ab-pc-flag"
            >
              <i />
            </span>
          </PhotoTilt>

          <div className="ab-band-text">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs opacity-80">
              <span>@{PROFILE.handle}</span>
              <span aria-hidden="true">·</span>
              <span>NIM {PROFILE.nim}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.semester[locale]}</span>
            </div>

            <h1 className="text-h1 font-bold leading-none tracking-tight">
              {PROFILE.fullName}
            </h1>

            <p className="font-mono text-xs font-medium opacity-85 sm:text-sm">
              {PROFILE.headlineRoles[locale]}
            </p>

            <p className="max-w-3xl text-sm leading-relaxed opacity-90 sm:text-base">
              {PROFILE.aboutLead[locale]}
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-2.5 pt-1 font-mono text-xs">
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-bg px-4 py-2 font-sans text-xs font-semibold text-text shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-3.5"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                {locale === 'id' ? 'Unduh CV Resmi (PDF)' : 'Download Resume CV'}
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong px-3 py-2 text-xs font-medium transition-opacity hover:opacity-80"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-3.5"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                GitHub
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong px-3 py-2 text-xs font-medium transition-opacity hover:opacity-80"
              >
                LinkedIn
              </a>

              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong px-3 py-2 text-xs font-medium transition-opacity hover:opacity-80"
              >
                {PROFILE.instagramHandle}
              </a>

              <span className="inline-flex items-center gap-1.5 px-2 py-1 opacity-90">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 rounded-full bg-emerald-500"
                />
                {PROFILE.status[locale]}
              </span>
            </div>
          </div>
        </header>

        <div className="ab-body">
          {/* LEFT COLUMN (starts below overhanging 3D photo on desktop via .ab-body > section) */}
          <section aria-labelledby="edu-heading">
            <h2 id="edu-heading" className="ab-label">
              {locale === 'id' ? 'Pendidikan' : 'Education'}
            </h2>

            <div className="ab-edu">
              {PROFILE.educationList.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
                >
                  <div className="flex items-start gap-3.5">
                    {edu.logo ? (
                      <a
                        href={edu.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={edu.school}
                        className="ab-edu-logo bg-white p-1.5"
                      >
                        <img
                          alt={edu.school}
                          loading="lazy"
                          width={80}
                          height={80}
                          decoding="async"
                          className="size-full object-contain"
                          src={edu.logo}
                        />
                      </a>
                    ) : (
                      <div className="ab-edu-logo" aria-hidden="true">
                        {edu.monogram}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] font-medium text-text">
                          {edu.badge[locale]}
                        </span>
                        <span className="font-mono text-[11px] text-muted">
                          {edu.period[locale]}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-base font-bold leading-snug text-text">
                        {edu.url ? (
                          <a
                            href={edu.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {edu.school}
                          </a>
                        ) : (
                          edu.school
                        )}
                      </h3>

                      <p className="mt-0.5 font-mono text-xs font-medium text-text/80">
                        {edu.degree[locale]}
                      </p>

                      <p className="mt-0.5 text-xs text-muted">
                        {edu.location[locale]}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3.5 border-t border-border pt-3 text-justify text-xs leading-relaxed text-muted">
                    {edu.desc[locale]}
                  </p>

                  <ul className="mt-2.5 space-y-1 text-xs text-muted">
                    {edu.highlights[locale].map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 inline-block size-1.5 shrink-0 rounded-full bg-text opacity-60"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* QUICK FACTS & IDENTITY */}
            <h2 className="ab-label mt-6">
              {locale === 'id' ? 'Fakta & Identitas' : 'Quick Facts'}
            </h2>

            <div className="rounded-2xl border border-border bg-surface p-5">
              <dl className="divide-y divide-border text-xs">
                {PROFILE.quickFacts[locale].map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      {fact.label}
                    </dt>
                    <dd className="font-medium text-text">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 rounded-xl border border-border bg-surface-2 p-3.5 font-mono text-[11px] text-muted">
                <div className="flex items-center gap-2 font-semibold text-text">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4 shrink-0 text-emerald-500"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>
                    {locale === 'id'
                      ? 'Terverifikasi di PDDIKTI & UNU Yogyakarta'
                      : 'Verified Academic Entity (PDDIKTI)'}
                  </span>
                </div>
                <p className="mt-1.5 leading-relaxed">
                  {locale === 'id'
                    ? 'Mahasiswa aktif S1 Informatika Universitas Nahdlatul Ulama Yogyakarta (NIM 231111013 · Angkatan 2023).'
                    : 'Active undergraduate Informatics student at Universitas Nahdlatul Ulama Yogyakarta (ID 231111013 · Class of 2023).'}
                </p>
              </div>
            </div>
          </section>

          {/* RIGHT COLUMN: BIOGRAPHY & CORE PILLARS */}
          <div className="ab-bio grid content-start gap-8">
            <div>
              <h2 id="bio-heading" className="ab-label">
                {locale === 'id' ? 'Tentang Saya' : 'About Me'}
              </h2>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-text sm:text-base">
                {PROFILE.aboutBio[locale].map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* PERSONAL MOTTO / PHILOSOPHY BANNER */}
              <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                    {locale === 'id'
                      ? 'Filosofi Rekayasa & Eksplorasi'
                      : 'Engineering Philosophy'}
                  </span>
                  <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                    GitHub Bio: &ldquo;{PROFILE.githubBio}&rdquo;
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {locale === 'id'
                    ? 'Memadukan ketajaman komunikasi visual dari latar belakang Multimedia dengan disiplin rekayasa perangkat lunak Informatika—membangun sistem yang tidak hanya tangguh di sisi arsitektur database dan mikrokontroler, tetapi juga intuitif dan berkarakter di sisi antarmuka pengguna.'
                    : 'Combining visual storytelling from a Multimedia background with rigorous Informatics software engineering—crafting systems that are both structurally sound across databases and microcontrollers, and intuitive at the human interface.'}
                </p>
              </div>
            </div>

            {/* 4 CORE COMPETENCY PILLARS */}
            <div>
              <h2 className="ab-label">
                {locale === 'id'
                  ? 'Pilar Keahlian & Fokus Rekayasa'
                  : 'Core Engineering Pillars'}
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PROFILE.focusPillars.map((pillar) => (
                  <article
                    key={pillar.id}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-2xl font-bold text-muted">
                          {pillar.number}
                        </span>
                        <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                          {pillar.projects.length}{' '}
                          {locale === 'id' ? 'Proyek' : 'Projects'}
                        </span>
                      </div>

                      <h3 className="mt-2 text-base font-bold leading-snug text-text">
                        {pillar.title[locale]}
                      </h3>

                      <p className="mt-0.5 font-mono text-[11px] text-muted">
                        {pillar.subtitle[locale]}
                      </p>

                      <p className="mt-3 text-xs leading-relaxed text-muted">
                        {pillar.desc[locale]}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-border pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {pillar.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-text"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. HONORS, CONFERENCES & MEDIA PUBLICATIONS */}
      <section
        aria-labelledby="awards-heading"
        className="mt-16 border-t border-border pt-16"
      >
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-text">
              <span className="inline-block size-2 rounded-full bg-emerald-500" />
              {locale === 'id'
                ? 'Rekam Jejak Kompetisi, Konferensi & Riset'
                : 'Competitions, Conferences & Applied Research'}
            </span>
            <h2 id="awards-heading" className="mt-3 text-h2 font-bold">
              {locale === 'id'
                ? 'Prestasi, Konferensi & Liputan Publikasi'
                : 'Honors, Conferences & Media Press'}
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-muted sm:text-sm">
            {locale === 'id'
              ? 'Pencapaian sayembara nasional, partisipasi hackathon & konferensi internasional, serta riset inovasi mahasiswa UNU Yogyakarta.'
              : 'National competition awards, hackathon & international conference participation, and UNU Yogyakarta student research.'}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {AWARDS_AND_PUBLICATIONS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-border bg-surface-2 px-3 py-0.5 font-mono text-xs font-semibold text-text">
                    {item.badge[locale]}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {item.year} · {item.category[locale]}
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-bold leading-snug text-text">
                  {item.title[locale]}
                </h3>

                <p className="mt-1 font-mono text-xs text-muted">
                  {item.issuer[locale]}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.summary[locale]}
                </p>
              </div>

              {item.url && (
                <div className="mt-5 border-t border-border pt-3.5">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-text hover:underline"
                  >
                    <span>
                      {item.sourceLabel ||
                        (locale === 'id'
                          ? 'Baca Sumber Publikasi'
                          : 'Read Publication')}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-3.5"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 3. PROFESSIONAL, FIELD & ORGANIZATIONAL TRACK RECORD */}
      <section
        aria-labelledby="roles-heading"
        className="mt-16 border-t border-border pt-16"
      >
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-text">
              {locale === 'id'
                ? 'Magang, Industri, Lapangan & Organisasi'
                : 'Internships, Industry, Fieldwork & Organizations'}
            </span>
            <h2 id="roles-heading" className="mt-3 text-h2 font-bold">
              {locale === 'id'
                ? 'Rangkuman Jejak Peran & Aktivitas'
                : 'Experience & Leadership Snapshot'}
            </h2>
          </div>

          <Link
            href="/experience"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 font-mono text-xs font-semibold text-text transition-colors hover:border-border-strong hover:bg-surface-2"
          >
            <span>
              {locale === 'id'
                ? 'Lihat Timeline Pengalaman Lengkap'
                : 'View Full Experience Timeline'}
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((xp) => (
            <article
              key={xp.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] font-medium text-text">
                    {xp.type === 'WORK'
                      ? locale === 'id'
                        ? 'Profesional / Magang'
                        : 'Professional / Intern'
                      : locale === 'id'
                        ? 'Organisasi & Akademik'
                        : 'Organization & Academic'}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {xp.period[locale]}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold leading-snug text-text">
                  {xp.role[locale]}
                </h3>

                <p className="mt-0.5 font-mono text-xs text-muted">
                  {xp.org[locale]}
                </p>

                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted">
                  {xp.bullets[locale].slice(0, 2).map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 inline-block size-1.5 shrink-0 rounded-full bg-text opacity-60"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. COMPLETE GITHUB REPOSITORY ARCHIVE (@Reyyy-05) */}
      <section
        aria-labelledby="repos-heading"
        className="mt-16 border-t border-border pt-16"
      >
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-text">
              github.com/{PROFILE.handle} · {PROFILE.repositoryArchive.length}+{' '}
              {locale === 'id' ? 'Proyek Terindeks' : 'Indexed Repositories'}
            </span>
            <h2 id="repos-heading" className="mt-3 text-h2 font-bold">
              {locale === 'id'
                ? 'Indeks Produk & Repositori GitHub'
                : 'Product & GitHub Repository Index'}
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
              {locale === 'id'
                ? 'Daftar lengkap repositori kode sumber dan aplikasi yang telah saya bangun—mencakup sistem enterprise, katalog komersial, aplikasi mobile, protokol integritas data, hingga eksperimen AI & IoT.'
                : 'Comprehensive index of source code repositories and applications I have built—spanning enterprise systems, commercial catalogs, mobile apps, data provenance protocols, and AI/IoT experiments.'}
            </p>
          </div>

          <div
            role="group"
            aria-label={
              locale === 'id' ? 'Filter kategori repositori' : 'Filter repositories'
            }
            className="flex flex-wrap gap-1.5"
          >
            {(
              [
                {
                  id: 'all',
                  label: {
                    id: `Semua (${PROFILE.repositoryArchive.length})`,
                    en: `All (${PROFILE.repositoryArchive.length})`,
                  },
                },
                {
                  id: 'featured',
                  label: { id: 'Unggulan', en: 'Featured' },
                },
                {
                  id: 'web',
                  label: { id: 'Web & Enterprise', en: 'Web & Enterprise' },
                },
                {
                  id: 'mobile',
                  label: { id: 'Mobile Apps', en: 'Mobile Apps' },
                },
                {
                  id: 'iot-data',
                  label: { id: 'IoT, Data & AI', en: 'IoT, Data & AI' },
                },
              ] as const
            ).map((tab) => {
              const active = repoFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRepoFilter(tab.id)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    active
                      ? 'border-text bg-text text-bg'
                      : 'border-border bg-surface text-muted hover:border-border-strong hover:text-text'
                  }`}
                >
                  {tab.label[locale]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo) => (
            <article
              key={repo.name}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] font-medium text-text">
                    {repo.category[locale]}
                  </span>
                  {repo.liveUrl && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-500">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      Live Demo
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-base font-bold leading-snug text-text">
                  {repo.title}
                </h3>

                <p className="mt-0.5 font-mono text-[11px] text-muted">
                  @{PROFILE.handle}/{repo.name}
                </p>

                <p className="mt-2.5 text-xs leading-relaxed text-muted">
                  {repo.desc[locale]}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border">
                <div className="flex flex-wrap gap-1 mb-3">
                  {repo.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 font-mono text-xs font-semibold">
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-text hover:underline"
                  >
                    <span>GitHub Repo</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted hover:text-text hover:underline"
                    >
                      <span>Live Preview</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
