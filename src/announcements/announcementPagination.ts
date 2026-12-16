import type { AwsAnnouncementPage } from './announcementTypes';

export const announcementPageSize = 25;

export type AnnouncementPaginationState = {
  requestPage: number;
  requestNeeded: boolean;
  failed: boolean;
  blocked: boolean;
  hasMore: boolean;
};

export function announcementPaginationState({
  pickedOnly,
  page,
  pages,
  failedAtPage,
  mergedLength,
}: {
  pickedOnly: boolean;
  page: number;
  pages: readonly AwsAnnouncementPage[];
  failedAtPage?: number;
  mergedLength: number;
}): AnnouncementPaginationState {
  const latestPage = pages.at(-1);
  const needsNextRemotePage = Boolean(
    !pickedOnly &&
      failedAtPage === undefined &&
      latestPage?.hasNext &&
      mergedLength < (page + 1) * announcementPageSize,
  );
  const requestPage = needsNextRemotePage ? pages.length : page;
  const failed = !pickedOnly && failedAtPage !== undefined;
  const requestNeeded = Boolean(
    !pickedOnly &&
      !failed &&
      !pages[requestPage] &&
      (latestPage === undefined || latestPage.hasNext || requestPage < pages.length),
  );
  const incomplete = Boolean(
    !pickedOnly &&
      ((latestPage?.hasNext && mergedLength < (page + 1) * announcementPageSize) ||
        (failedAtPage !== undefined && failedAtPage === page)),
  );
  return {
    requestPage,
    requestNeeded,
    failed,
    blocked: incomplete && (requestNeeded || (failed && failedAtPage === page)),
    hasMore: Boolean(
      !pickedOnly && (latestPage?.hasNext || mergedLength > (page + 1) * announcementPageSize),
    ),
  };
}
