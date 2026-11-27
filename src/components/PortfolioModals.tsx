import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ExternalLink,
  Github,
  Pencil,
  Upload,
  X,
} from 'lucide-react';
import { sanitizeExternalUrl, type ProjectItem } from '../utils/portfolioLogic';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onConfigureProjectLink: (project: ProjectItem, kind: 'live' | 'github') => void;
  onEditProject: (project: ProjectItem) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onConfigureProjectLink,
  onEditProject,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#D8CFC2] bg-[#F5F2EC] p-6 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D8CFC2] pb-5">
          <div>
            <p className="text-xs font-medium text-[#171717]/65">
              <span className="font-mono text-[#8B5CF6]">{project.index}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{project.category}</span>
            </p>
            <h3
              id="case-study-title"
              className="mt-2 font-display text-2xl font-semibold text-[#171717] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D8CFC2] text-[#171717] transition-colors hover:border-[#171717]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 overflow-hidden border border-[#D8CFC2] bg-[#EAE4DA]">
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#171717]/80">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717]/60">
              Overview
            </h4>
            <p className="mt-2">{project.caseStudySummary}</p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717]/60">
              Key Focus Areas
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              {project.caseStudyFocus.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717]/60">
              Technologies
            </h4>
            <p className="mt-1.5 text-[#171717]">
              {project.technologies.length > 0
                ? project.technologies.join(' · ')
                : '[Editable placeholder — add confirmed technologies]'}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#D8CFC2] pt-5">
          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 bg-[#171717] px-4 py-2 text-xs font-medium text-[#F5F2EC] transition-colors hover:bg-[#8B5CF6]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View GitHub Repository</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onConfigureProjectLink(project, 'github')}
                className="inline-flex min-h-[40px] items-center gap-2 border border-[#171717]/25 px-4 py-2 text-xs font-medium text-[#171717] transition-colors hover:border-[#171717]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Set GitHub Repo</span>
              </button>
            )}

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 border border-[#171717]/25 px-4 py-2 text-xs font-medium text-[#171717] transition-colors hover:border-[#171717]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            ) : (
              <span className="text-xs text-[#8A8178]">
                Live Demo: Pending deployment URL
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEditProject(project);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#8B5CF6] underline underline-offset-4 hover:text-[#171717]"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Project</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface ProjectEditorModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSave: (updated: ProjectItem) => void;
}

export function ProjectEditorModal({
  project,
  onClose,
  onSave,
}: ProjectEditorModalProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [techInput, setTechInput] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [image, setImage] = useState('');
  const [urlError, setUrlError] = useState('');

  useEffect(() => {
    if (!project) return;
    setTitle(project.title);
    setCategory(project.category);
    setDescription(project.description);
    setTechInput(project.technologies.join(', '));
    setLiveDemoUrl(project.liveDemoUrl);
    setGithubUrl(project.githubUrl);
    setImage(project.image);
    setUrlError('');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const liveCheck = sanitizeExternalUrl(liveDemoUrl);
    if (!liveCheck.valid) {
      setUrlError(`Live Demo URL: ${liveCheck.error}`);
      return;
    }
    const gitCheck = sanitizeExternalUrl(githubUrl);
    if (!gitCheck.valid) {
      setUrlError(`GitHub URL: ${gitCheck.error}`);
      return;
    }

    const technologies = techInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    onSave({
      ...project,
      title: title.trim() || project.title,
      category: category.trim() || project.category,
      description: description.trim() || project.description,
      technologies,
      liveDemoUrl: liveCheck.normalized,
      githubUrl: gitCheck.normalized,
      image,
      isPlaceholder: false,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#D8CFC2] bg-[#F5F2EC] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D8CFC2] pb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#8B5CF6]">
              Project {project.index}
            </p>
            <h3
              id="edit-project-title"
              className="mt-1 font-display text-2xl font-semibold text-[#171717]"
            >
              Edit Project Details
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project editor"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D8CFC2] text-[#171717] hover:border-[#171717]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="proj-title"
              className="block text-xs font-medium text-[#171717]"
            >
              Project Title
            </label>
            <input
              id="proj-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1.5 w-full border border-[#D8CFC2] bg-white px-3.5 py-2 text-sm text-[#171717] focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="proj-category"
              className="block text-xs font-medium text-[#171717]"
            >
              Category
            </label>
            <input
              id="proj-category"
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1.5 w-full border border-[#D8CFC2] bg-white px-3.5 py-2 text-sm text-[#171717] focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="proj-desc"
              className="block text-xs font-medium text-[#171717]"
            >
              Description
            </label>
            <textarea
              id="proj-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1.5 w-full border border-[#D8CFC2] bg-white px-3.5 py-2 text-sm text-[#171717] focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="proj-tech"
              className="block text-xs font-medium text-[#171717]"
            >
              Confirmed Technologies (comma-separated)
            </label>
            <input
              id="proj-tech"
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="e.g. HTML, CSS, JavaScript"
              className="mt-1.5 w-full border border-[#D8CFC2] bg-white px-3.5 py-2 text-sm text-[#171717] focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="proj-live"
                className="block text-xs font-medium text-[#171717]"
              >
                Live Demo URL
              </label>
              <input
                id="proj-live"
                type="text"
                value={liveDemoUrl}
                onChange={(e) => {
                  setLiveDemoUrl(e.target.value);
                  setUrlError('');
                }}
                placeholder="https://example.com"
                className="mt-1.5 w-full border border-[#D8CFC2] bg-white px-3.5 py-2 text-sm text-[#171717] focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="proj-git"
                className="block text-xs font-medium text-[#171717]"
              >
                GitHub Repository URL
              </label>
              <input
                id="proj-git"
                type="text"
                value={githubUrl}
                onChange={(e) => {
                  setGithubUrl(e.target.value);
                  setUrlError('');
                }}
                placeholder="https://github.com/user/repo"
                className="mt-1.5 w-full border border-[#D8CFC2] bg-white px-3.5 py-2 text-sm text-[#171717] focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="sr-only"
              aria-label="Upload project screenshot"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex min-h-[38px] items-center gap-2 border border-[#D8CFC2] bg-[#EFEAE1] px-3.5 py-1.5 text-xs font-medium text-[#171717] hover:border-[#171717]"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upload Custom Screenshot</span>
            </button>
          </div>

          {urlError && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {urlError}
            </p>
          )}

          <div className="flex items-center gap-3 border-t border-[#D8CFC2] pt-4">
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#171717] px-5 py-2 text-xs font-medium text-[#F5F2EC] hover:bg-[#8B5CF6]"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save Changes</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] items-center border border-[#D8CFC2] px-4 py-2 text-xs font-medium text-[#171717] hover:border-[#171717]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export interface LinkTarget {
  label: string;
  currentUrl: string;
  placeholderHint: string;
  onSaveUrl: (url: string) => void;
}

interface LinkEditorModalProps {
  target: LinkTarget | null;
  onClose: () => void;
}

export function LinkEditorModal({ target, onClose }: LinkEditorModalProps) {
  const [urlInput, setUrlInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!target) return;
    setUrlInput(target.currentUrl);
    setError('');
  }, [target]);

  useEffect(() => {
    if (!target) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [target, onClose]);

  if (!target) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const check = sanitizeExternalUrl(urlInput);
    if (!check.valid) {
      setError(check.error || 'Invalid URL');
      return;
    }
    target.onSaveUrl(check.normalized);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="link-editor-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md border border-[#D8CFC2] bg-[#F5F2EC] p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D8CFC2] pb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#8B5CF6]">
              Editable Placeholder Link
            </p>
            <h3
              id="link-editor-title"
              className="mt-1 font-display text-xl font-semibold text-[#171717]"
            >
              {target.label}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close link configuration dialog"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#D8CFC2] text-[#171717] hover:border-[#171717]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#171717]/75">
          This destination is currently an unconfigured placeholder so no fake
          URLs are presented. Enter the actual URL below to link it cleanly.
        </p>

        <form onSubmit={handleSave} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="editable-link-input"
              className="block text-xs font-medium text-[#171717]"
            >
              Destination URL
            </label>
            <input
              id="editable-link-input"
              type="text"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                setError('');
              }}
              placeholder={target.placeholderHint}
              className="mt-1.5 w-full border border-[#D8CFC2] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#8B5CF6] focus:outline-none"
            />
            {error && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[40px] items-center gap-2 bg-[#171717] px-4 py-2 text-xs font-medium text-[#F5F2EC] hover:bg-[#8B5CF6]"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save Link</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center border border-[#D8CFC2] px-4 py-2 text-xs font-medium text-[#171717] hover:border-[#171717]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
