import { usePreferences } from '../preferences';
import { type Question, questionKey } from '../questions';
import figures from './ans-c01.json';
import privateLinkDiagram from './ans-c01/privatelink-overlapping-cidr.svg';
import resolverDiagram from './ans-c01/route53-resolver-hybrid.svg';
import s3Diagram from './ans-c01/s3-interface-endpoint-vpn.svg';
import transitGatewayDiagram from './ans-c01/transit-gateway-appliance-mode.svg';
import './question-figure.css';

const figureKeys = new Map<string, keyof typeof figures>([
  [questionKey({ id: 'ans-c01-practice-01', revision: 1 }), 'dns'],
  [questionKey({ id: 'ans-c01-practice-04', revision: 1 }), 'appliance'],
  [questionKey({ id: 'ans-c01-practice-05', revision: 1 }), 'privateLink'],
  [questionKey({ id: 'ans-c01-practice-06', revision: 1 }), 's3'],
  [questionKey({ id: 'ans-c01-practice-01', revision: 3 }), 'resolverPaths'],
  [questionKey({ id: 'ans-c01-practice-04', revision: 3 }), 'appliance'],
  [questionKey({ id: 'ans-c01-practice-05', revision: 3 }), 'privateLink'],
  [questionKey({ id: 'ans-c01-practice-06', revision: 3 }), 's3SecurityGroup'],
]);

const diagrams: Record<string, string> = {
  'route53-resolver-hybrid': resolverDiagram,
  'transit-gateway-appliance-mode': transitGatewayDiagram,
  'privatelink-overlapping-cidr': privateLinkDiagram,
  's3-interface-endpoint-vpn': s3Diagram,
};

export function QuestionFigure({ question }: { question: Pick<Question, 'id' | 'revision'> }) {
  const { locale } = usePreferences();
  const key = figureKeys.get(questionKey(question));
  if (!key) return null;
  const figure = figures[key];
  const diagram = diagrams[figure.diagram];
  if (!diagram) throw new Error(`Missing question diagram: ${figure.diagram}`);

  return (
    <figure className="question-figure">
      <img src={diagram} alt={figure.caption[locale]} lang={locale} />
      <figcaption lang={locale} aria-hidden="true">
        {figure.caption[locale]}
      </figcaption>
    </figure>
  );
}
