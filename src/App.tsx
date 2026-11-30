import { useEffect } from 'react'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import { projects } from './data/projects'
import Hero from './components/Hero'
import ProjectCard from './components/ProjectCard'
import Footer from './components/Footer'
import { strings } from './i18n/strings'

function useDrawingReveals() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

function Portfolio() {
  const { lang } = useLanguage()
  useDrawingReveals()
  const featured = projects.find((project) => project.group === 'featured')
  const selected = projects.filter((project) => project.group === 'selected')
  const prototypes = projects.filter((project) => project.group === 'prototype')
  const archived = projects.filter((project) => project.group === 'archived')
  const sheets = projects.length - archived.length

  return (
    <div className="min-h-screen bg-carbon text-paper">
      <Hero />
      <main id="work" className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-24">
        <div className="mb-12" data-reveal>
          <p className="mb-4 section-rule">{strings.work[lang]} / 2026</p>
          <div className="flex items-end justify-between gap-6 border-b border-rule pb-5">
            <div>
              <h2 className="section-title">{strings.featuredLabel[lang]}</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{lang === 'es' ? 'Una selección de sistemas de software, simulación y experimentos técnicos.' : 'A selected record of software systems, simulation work and technical experiments.'}</p>
            </div>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:block">01 — {String(sheets).padStart(2, '0')}</span>
          </div>
        </div>

        {featured ? <ProjectCard project={featured} featured sheets={sheets} /> : null}

        <section className="mt-24" aria-labelledby="selected-heading">
          <div className="mb-8" data-reveal>
            <p className="mb-4 section-rule">02 / SELECTED SYSTEMS</p>
            <h2 id="selected-heading" className="section-title">{strings.selectedLabel[lang]}</h2>
          </div>
          <div className="grid gap-x-12 md:grid-cols-2">
            {selected.map((project) => <ProjectCard key={project.id} project={project} stacked sheets={sheets} />)}
          </div>
        </section>

        <section className="mt-24" aria-labelledby="archive-heading">
          <div className="mb-8" data-reveal>
            <p className="mb-4 section-rule">03 / DEVELOPMENT RECORD</p>
            <h2 id="archive-heading" className="section-title">{strings.experimentsLabel[lang]}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{strings.experimentsIntro[lang]}</p>
          </div>
          {prototypes.map((project) => <ProjectCard key={project.id} project={project} sheets={sheets} />)}
          {archived.length ? (
            <div className="mt-14" data-reveal>
              <p className="mb-3 technical-label text-accent">{strings.archiveLabel[lang]}</p>
              <ul className="border-t border-rule">
                {archived.map((project) => (
                  <li key={project.id} className="archive-row">
                    <span className="font-mono text-[9px] tracking-[0.14em] text-muted">{project.index}</span>
                    <span className="text-base font-medium text-paper">{project.name}</span>
                    <span className="archive-desc text-sm text-muted">{project.description[lang]} <span className="font-mono text-[9px] uppercase tracking-[0.1em]">· {project.stack.join(' · ')}</span></span>
                    <span className="archive-links flex gap-4 font-mono text-[9px] uppercase tracking-[0.14em]">
                      <a href={project.repo} target="_blank" rel="noreferrer" className="text-paper underline decoration-accent underline-offset-4 hover:text-accent">{strings.repo[lang]} ↗</a>
                      {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer" className="text-paper underline decoration-accent underline-offset-4 hover:text-accent">Demo ↗</a> : null}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return <LanguageProvider><Portfolio /></LanguageProvider>
}
