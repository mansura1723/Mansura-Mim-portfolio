import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  CaseStudyModal,
  LinkEditorModal,
  ProjectEditorModal,
  type LinkTarget,
} from './components/PortfolioModals';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  INITIAL_EDUCATION,
  INITIAL_PROJECTS,
  INITIAL_SKILLS,
  INITIAL_SOCIAL_LINKS,
  PORTFOLIO_IDENTITY,
  type SocialLinksState,
} from './data/portfolioData';
import type { EducationRecord, ProjectItem } from './utils/portfolioLogic';

const STORAGE_KEY = 'mansura_mim_portfolio_v4';

interface PersistedPortfolioState {
  portrait?: string;
  projects?: ProjectItem[];
  education?: EducationRecord;
  socialLinks?: SocialLinksState;
}

function loadPersistedState(): PersistedPortfolioState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as PersistedPortfolioState;
  } catch {
    return {};
  }
}

export default function App() {
  const [persisted] = useState<PersistedPortfolioState>(() =>
    typeof window !== 'undefined' ? loadPersistedState() : {},
  );

  const [portraitSrc, setPortraitSrc] = useState<string>(
    persisted.portrait || PORTFOLIO_IDENTITY.portraitImage,
  );
  const [projects, setProjects] = useState<ProjectItem[]>(
    persisted.projects && persisted.projects.length > 0
      ? persisted.projects
      : INITIAL_PROJECTS,
  );
  const [education, setEducation] = useState<EducationRecord>(
    persisted.education || INITIAL_EDUCATION,
  );
  const [socialLinks, setSocialLinks] = useState<SocialLinksState>(
    persisted.socialLinks || INITIAL_SOCIAL_LINKS,
  );

  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    null,
  );
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null,
  );
  const [linkTarget, setLinkTarget] = useState<LinkTarget | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const showNotice = useCallback((message: string) => {
    setStatusNotice(message);
    window.setTimeout(() => {
      setStatusNotice((curr) => (curr === message ? null : curr));
    }, 3200);
  }, []);

  useEffect(() => {
    try {
      const payload: PersistedPortfolioState = {
        portrait:
          portraitSrc !== PORTFOLIO_IDENTITY.portraitImage
            ? portraitSrc
            : undefined,
        projects,
        education,
        socialLinks,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [portraitSrc, projects, education, socialLinks]);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'projects',
      'skills',
      'education',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    setActiveSection(sectionId);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleConfigureSocialLink = (platform: 'github' | 'linkedin') => {
    const isGitHub = platform === 'github';
    setLinkTarget({
      label: isGitHub ? 'GitHub Profile URL' : 'LinkedIn Profile URL',
      currentUrl: isGitHub ? socialLinks.githubUrl : socialLinks.linkedinUrl,
      placeholderHint: isGitHub
        ? 'https://github.com/your-username'
        : 'https://linkedin.com/in/your-username',
      onSaveUrl: (url) => {
        setSocialLinks((prev) => ({
          ...prev,
          [isGitHub ? 'githubUrl' : 'linkedinUrl']: url,
        }));
        showNotice(
          url
            ? `Saved ${isGitHub ? 'GitHub' : 'LinkedIn'} profile link.`
            : `Cleared ${isGitHub ? 'GitHub' : 'LinkedIn'} profile link.`,
        );
      },
    });
  };

  const handleConfigureProjectLink = (
    project: ProjectItem,
    kind: 'live' | 'github',
  ) => {
    const isLive = kind === 'live';
    setLinkTarget({
      label: `${project.title} — ${isLive ? 'Live Demo' : 'GitHub Repository'}`,
      currentUrl: isLive ? project.liveDemoUrl : project.githubUrl,
      placeholderHint: isLive
        ? 'https://your-project-demo.com'
        : 'https://github.com/username/repository',
      onSaveUrl: (url) => {
        setProjects((prev) =>
          prev.map((item) =>
            item.id === project.id
              ? {
                  ...item,
                  [isLive ? 'liveDemoUrl' : 'githubUrl']: url,
                }
              : item,
          ),
        );
        setActiveCaseStudy((curr) =>
          curr && curr.id === project.id
            ? { ...curr, [isLive ? 'liveDemoUrl' : 'githubUrl']: url }
            : curr,
        );
        showNotice(
          url
            ? `Updated ${isLive ? 'Live Demo' : 'GitHub'} link for ${project.title}.`
            : `Cleared ${isLive ? 'Live Demo' : 'GitHub'} link for ${project.title}.`,
        );
      },
    });
  };

  const handleSaveProject = (updated: ProjectItem) => {
    setProjects((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item)),
    );
    showNotice(`Updated ${updated.title}.`);
  };

  const handleSaveEducation = (record: EducationRecord) => {
    setEducation(record);
    showNotice('Saved education details.');
  };

  const hasCustomPortrait = portraitSrc !== PORTFOLIO_IDENTITY.portraitImage;
  const hasCustomEdits =
    hasCustomPortrait ||
    JSON.stringify(socialLinks) !== JSON.stringify(INITIAL_SOCIAL_LINKS) ||
    JSON.stringify(education) !== JSON.stringify(INITIAL_EDUCATION) ||
    JSON.stringify(projects) !== JSON.stringify(INITIAL_PROJECTS);

  const handleResetAllEdits = () => {
    setPortraitSrc(PORTFOLIO_IDENTITY.portraitImage);
    setProjects(INITIAL_PROJECTS);
    setEducation(INITIAL_EDUCATION);
    setSocialLinks(INITIAL_SOCIAL_LINKS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showNotice('Restored default portfolio placeholders.');
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] text-[#171717]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#171717] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#F5F2EC]"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content">
        <HeroSection
          portraitSrc={portraitSrc}
          hasCustomPortrait={hasCustomPortrait}
          onReplacePortrait={(url) => {
            setPortraitSrc(url);
            showNotice('Portrait updated.');
          }}
          onResetPortrait={() => {
            setPortraitSrc(PORTFOLIO_IDENTITY.portraitImage);
            showNotice('Portrait reset to default.');
          }}
          onExploreWork={() => handleNavigate('projects')}
          onGetInTouch={() => handleNavigate('contact')}
          onScrollDown={() => handleNavigate('about')}
          socialLinks={socialLinks}
          onConfigureSocialLink={handleConfigureSocialLink}
        />

        <AboutSection />

        <ProjectsSection
          projects={projects}
          onOpenCaseStudy={(project) => setActiveCaseStudy(project)}
          onEditProject={(project) => setEditingProject(project)}
        />

        <SkillsSection skills={INITIAL_SKILLS} />

        <ProcessSection />

        <EducationSection
          education={education}
          onSaveEducation={handleSaveEducation}
        />

        <ContactSection
          socialLinks={socialLinks}
          onConfigureSocialLink={handleConfigureSocialLink}
        />
      </main>

      <Footer
        onNavigate={handleNavigate}
        hasCustomEdits={hasCustomEdits}
        onResetAllEdits={handleResetAllEdits}
      />

      {/* Accessible Modals */}
      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onConfigureProjectLink={handleConfigureProjectLink}
        onEditProject={(project) => setEditingProject(project)}
      />

      <ProjectEditorModal
        project={editingProject}
        onClose={() => setEditingProject(null)}
        onSave={handleSaveProject}
      />

      <LinkEditorModal
        target={linkTarget}
        onClose={() => setLinkTarget(null)}
      />

      {/* Quiet Toast Feedback */}
      {statusNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 border border-[#D8CFC2] bg-[#171717] px-4 py-2.5 text-xs font-medium text-[#F5F2EC]"
        >
          {statusNotice}
        </div>
      )}
    </div>
  );
}
