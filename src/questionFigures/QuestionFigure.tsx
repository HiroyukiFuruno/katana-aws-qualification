import { imageSlot } from '../images/catalog';
import { ImageSlot } from '../images/ImageSlot';
import { usePreferences } from '../preferences';
import { type Question, questionKey } from '../questions';
import figures from './ans-c01.json';
import './question-figure.css';

const figureKeys = new Map<string, keyof typeof figures>([
  [questionKey({ id: 'ans-c01-practice-01', revision: 1 }), 'dns'],
  [questionKey({ id: 'ans-c01-practice-04', revision: 1 }), 'appliance'],
  [questionKey({ id: 'ans-c01-practice-05', revision: 1 }), 'privateLink'],
  [questionKey({ id: 'ans-c01-practice-06', revision: 1 }), 's3'],
  [questionKey({ id: 'ans-c01-practice-01', revision: 3 }), 'resolverPaths'],
  [questionKey({ id: 'ans-c01-practice-04', revision: 3 }), 'appliance'],
  [questionKey({ id: 'ans-c01-practice-04', revision: 4 }), 'appliance'],
  [questionKey({ id: 'ans-c01-practice-05', revision: 3 }), 'privateLink'],
  [questionKey({ id: 'ans-c01-practice-06', revision: 3 }), 's3SecurityGroup'],
]);

export function QuestionFigure({ question }: { question: Pick<Question, 'id' | 'revision'> }) {
  const { locale } = usePreferences();
  const key = figureKeys.get(questionKey(question));
  if (!key) return null;
  const figure = figures[key];

  return (
    <figure className="question-figure">
      <ImageSlot id={imageSlot('question', 'ans-c01', figure.diagram)} locale={locale} />
      <figcaption lang={locale}>{figure.caption[locale]}</figcaption>
    </figure>
  );
}
