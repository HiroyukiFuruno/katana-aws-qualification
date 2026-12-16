export const retryableDockerBindExitCode = 75;

export function isRetryableInitialDockerBindFailure(command: string, args: string[], output: string) {
  return (
    command === 'docker' &&
    args.includes('up') &&
    args.includes('database') &&
    args.includes('auth') &&
    /(?:Bind for [^\r\n]+ failed: port is already allocated|failed to bind host port[\s\S]*address already in use)/i.test(
      output,
    )
  );
}
