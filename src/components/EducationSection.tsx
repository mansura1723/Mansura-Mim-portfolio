import { useEffect, useState } from 'react';
import { Check, GraduationCap, Pencil, X } from 'lucide-react';
import {
  normalizeEducationRecord,
  type EducationRecord,
} from '../utils/portfolioLogic';

interface EducationSectionProps {
  education: EducationRecord;
  onSaveEducation: (record: EducationRecord) => void;
}

const FIELDS: Array<{
  key: keyof EducationRecord;
  label: string;
  placeholder: string;
}> = [
  {
    key: 'institution',
    label: 'Institution',
    placeholder: 'Enter your university or college name',
  },
  {
    key: 'department',
    label: 'Department',
    placeholder: 'Enter your academic department',
  },
  {
    key: 'degree',
    label: 'Degree',
    placeholder: 'Enter your degree program',
  },
  {
    key: 'academicPeriod',
    label: 'Academic Period',
    placeholder: 'e.g. 2025 – Present',
  },
];

export function EducationSection({
  education,
  onSaveEducation,
}: EducationSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<EducationRecord>(education);

  useEffect(() => {
    setDraft(education);
  }, [education]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveEducation(normalizeEducationRecord(draft));
    setIsEditing(false);
  };

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[#D8CFC2] bg-[#F5F2EC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-widest uppercase text-[#8B5CF6]">
              Academic Background
            </p>
            <h2
              id="education-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl"
            >
              Education
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#8A8178]">
              Current academic studies in Information Technology and software
              foundations.
            </p>

            {!isEditing && (
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#171717] bg-transparent px-4 py-2 text-xs font-medium text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F5F2EC] whitespace-nowrap shrink-0"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Education</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Monograph Read View or Inline Edit Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#D8CFC2] bg-white p-7 sm:p-10">
              <div className="mb-6 flex items-center justify-between border-b border-[#D8CFC2] pb-4">
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#171717]/80">
                  <GraduationCap
                    className="h-4 w-4 text-[#8B5CF6]"
                    aria-hidden="true"
                  />
                  <span>Academic Record</span>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#8A8178]">
                  {education.academicPeriod.trim() || 'Current'}
                </span>
              </div>

              {isEditing ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {FIELDS.map((field) => (
                    <div key={field.key}>
                      <label
                        htmlFor={`edu-${field.key}`}
                        className="block text-xs font-medium text-[#171717]/80"
                      >
                        {field.label}
                      </label>
                      <input
                        id={`edu-${field.key}`}
                        type="text"
                        value={draft[field.key]}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            [field.key]: e.target.value,
                          }))
                        }
                        placeholder={field.placeholder}
                        className="mt-1.5 w-full border border-[#D8CFC2] bg-[#F5F2EC] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                  ))}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[42px] items-center gap-2 bg-[#171717] px-5 py-2 text-xs font-medium text-[#F5F2EC] transition-colors hover:bg-[#8B5CF6] whitespace-nowrap shrink-0"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Save Education</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(education);
                        setIsEditing(false);
                      }}
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#D8CFC2] bg-[#F5F2EC] px-4 py-2 text-xs font-medium text-[#171717] transition-colors hover:border-[#171717] whitespace-nowrap shrink-0"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </form>
              ) : (
                <dl className="divide-y divide-[#D8CFC2]">
                  {FIELDS.map((field) => {
                    const value = education[field.key].trim();
                    return (
                      <div
                        key={field.key}
                        className="grid grid-cols-1 gap-1.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-3 sm:gap-4"
                      >
                        <dt className="text-xs font-medium text-[#171717]/60">
                          {field.label}
                        </dt>
                        <dd className="sm:col-span-2 text-sm font-medium text-[#171717] sm:text-base">
                          {value || '—'}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
