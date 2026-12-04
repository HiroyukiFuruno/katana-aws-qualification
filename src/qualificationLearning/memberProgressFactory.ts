import { MemberQualificationProgress } from './memberProgress';
import type { MemberQualificationProgressOptions } from './memberProgressRpc';

export type { MemberQualificationProgressOptions } from './memberProgressRpc';
export const createMemberQualificationProgress = (options: MemberQualificationProgressOptions) =>
  new MemberQualificationProgress(options);
