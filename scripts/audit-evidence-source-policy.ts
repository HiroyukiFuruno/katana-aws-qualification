const kubernetesSupplementQuestion = 'scs-c03-d2-022';
const kubernetesSupplementRevision = 1;
const kubernetesSupplementUrl =
  'https://kubernetes.io/docs/reference/access-authn-authz/service-accounts-admin/';
const eksContextUrl = 'https://docs.aws.amazon.com/eks/latest/userguide/pod-configuration.html';

export function hasRequiredAuditSources(id: string, revision: number, section: string): boolean {
  const hasAwsSource =
    /^[-*] AWS根拠: https:\/\/(?:docs\.aws\.amazon\.com|aws\.amazon\.com)\/\S+\s+—\s+\S.+$/m.test(
      section,
    );
  const kubernetesLines = getKubernetesSupplementLines(section);
  const hasKubernetesSupplementLine = kubernetesLines.length > 0;
  if (id !== kubernetesSupplementQuestion || revision !== kubernetesSupplementRevision) {
    return hasAwsSource && !hasKubernetesSupplementLine;
  }
  if (kubernetesLines.some((line) => !isPinnedKubernetesSupplement(line))) {
    return false;
  }
  const hasKubernetesSupplement = hasNonEmptySourceDescription(
    section,
    'Kubernetes補助一次根拠',
    kubernetesSupplementUrl,
  );
  const hasEksContext = hasNonEmptySourceDescription(section, 'AWS根拠', eksContextUrl);
  return hasAwsSource && hasKubernetesSupplement && hasEksContext;
}

function hasNonEmptySourceDescription(section: string, label: string, url: string): boolean {
  const prefix = `- ${label}: ${url} — `;
  return section.split('\n').some((line) => line.startsWith(prefix) && line.slice(prefix.length).trim());
}

export function kubernetesSupplementUrls(id: string, section: string): string[] {
  if (id !== kubernetesSupplementQuestion || !/^[-*] revision: 1(?:\s|\/|$)/m.test(section)) {
    return [];
  }
  return getKubernetesSupplementLines(section)
    .filter(isPinnedKubernetesSupplement)
    .map((line) => line.match(/^[-*] Kubernetes補助一次根拠: (https:\/\/\S+)\s+—/)?.[1])
    .filter((url): url is string => url !== undefined);
}

function getKubernetesSupplementLines(section: string): string[] {
  return section.split('\n').filter((line) => /^[-*] Kubernetes補助一次根拠: /.test(line));
}

function isPinnedKubernetesSupplement(line: string): boolean {
  return (
    line.startsWith(`- Kubernetes補助一次根拠: ${kubernetesSupplementUrl} — `) &&
    line.slice(`- Kubernetes補助一次根拠: ${kubernetesSupplementUrl} — `.length).trim().length > 0
  );
}
