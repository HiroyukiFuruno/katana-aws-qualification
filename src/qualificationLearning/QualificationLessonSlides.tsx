import { useMemo, useState } from 'react';
import { LessonSlideShell } from '../fundamentals/learner/LessonSlideShell';
import { GlossaryLinks } from '../GlossaryLinks';
import { imageSlot } from '../images/catalog';
import { ImageSlot } from '../images/ImageSlot';
import { type Locale, localePath } from '../locales';
import { usePreferences } from '../preferences';
import { shuffle } from '../randomization';
import studyCopy from './copy.json' with { type: 'json' };
import type { LearningRoute } from './LearningViews';
import {
  qualificationExamHref,
  qualificationPrerequisitePath,
  qualificationSlideHref,
  qualificationUnitHref,
} from './routes';
import { StudyCheckpointForm, type StudyCheckpointResponse } from './StudyCheckpoint';
import { StudySectionMaterial } from './StudySectionMaterial';
import { qualificationSlideIndex, qualificationSlides } from './slideSteps';
import type { StudyUnit } from './types';

export function QualificationLessonSlides({
  route,
  unit,
  locale,
  requestedStep,
}: {
  route: LearningRoute;
  unit: StudyUnit;
  locale: Locale;
  requestedStep?: string;
}) {
  const { t } = usePreferences();
  const copy = studyCopy[locale];
  const steps = useMemo(() => qualificationSlides(unit, locale), [unit, locale]);
  const [choices] = useState(() =>
    Object.fromEntries(unit.checkpoints.map((question) => [question.id, shuffle(question.choices)])),
  );
  const [responses, setResponses] = useState<Record<string, StudyCheckpointResponse>>({});
  const position = qualificationSlideIndex(steps, requestedStep);
  const step = steps[position];
  const previous = steps[position - 1];
  const next = steps[position + 1];
  const unitIds = Object.keys(route.course.units);
  const nextUnitId = unitIds[unitIds.indexOf(unit.id) + 1];
  const catalogHref = localePath(locale, route.page);
  const articleHref = qualificationUnitHref(locale, route.courseId, unit.id);
  const href = (stepId: string) => qualificationSlideHref(locale, route.courseId, unit.id, stepId);
  const leave = () => location.assign(catalogHref);
  const response = step.kind === 'checkpoint' ? responses[step.question.id] : undefined;

  function moveTo(id: string) {
    history.pushState(null, '', href(id));
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  function advance() {
    if (next) moveTo(next.id);
    else if (nextUnitId) location.assign(qualificationSlideHref(locale, route.courseId, nextUnitId));
    else location.assign(qualificationExamHref(locale, route.courseId));
  }

  return (
    <LessonSlideShell
      step={{
        id: step.id,
        kind: step.kind,
        label: step.kind === 'reading' ? step.section.title : copy.checkpoints,
        position: position + 1,
        totalSteps: steps.length,
        remainingSteps: steps.length - position - 1,
      }}
      unitTitle={unit.title}
      catalogHref={catalogHref}
      catalogLabel={copy.back}
      onCatalog={leave}
      previousHref={previous ? href(previous.id) : undefined}
      onPrevious={previous ? () => moveTo(previous.id) : undefined}
      onNext={step.kind === 'checkpoint' && !response?.submitted ? undefined : advance}
      nextLabel={next ? undefined : nextUnitId ? copy.nextUnit : t('exam')}
    >
      <div className="qualification-lesson qualification-slide">
        {position === 0 && (
          <>
            <p className="qualification-objective">{unit.objective}</p>
            <nav className="qualification-related" aria-label={unit.title}>
              <a href={articleHref}>{copy.article}</a>
              {unit.prerequisites.map((prerequisite) => {
                const path = qualificationPrerequisitePath(locale, prerequisite);
                return (
                  <a key={path} href={path}>
                    {prerequisite.title}
                  </a>
                );
              })}
            </nav>
          </>
        )}
        {step.kind === 'reading' ? (
          <StudySectionMaterial
            locale={locale}
            courseId={route.courseId}
            unitId={unit.id}
            section={step.section}
            paragraphs={step.paragraphs}
          />
        ) : (
          <>
            <StudyCheckpointForm
              key={step.question.id}
              question={{ ...step.question, choices: choices[step.question.id] }}
              response={response}
              onChange={(updated) =>
                setResponses((current) => ({ ...current, [step.question.id]: updated }))
              }
            />
            {response?.submitted && (
              <ImageSlot
                id={imageSlot('qualification-checkpoint', route.courseId, unit.id, step.question.id)}
                locale={locale}
                expandLabel={copy.openDiagram}
              />
            )}
          </>
        )}
        {position === 0 && <GlossaryLinks locale={locale} terms={unit.glossaryTerms} />}
      </div>
    </LessonSlideShell>
  );
}
