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
  failedPage,
  mergedLength,
}: {
  pickedOnly: boolean;
  page: number;
  pages: readonly AwsAnnouncementPage[];
  failedPage?: number;
  mergedLength: number;
}): AnnouncementPaginationState {
  const latestPage = pages.at(-1);
  const needsNextRemotePage = Boolean(
    !pickedOnly &&
      failedPage === undefined &&
      latestPage?.hasNext &&
      mergedLength < (page + 1) * announcementPageSize,
  );
  const requestPage = needsNextRemotePage ? pages.length : page;
  const failed = !pickedOnly && failedPage !== undefined;
  const requestNeeded = Boolean(
    !pickedOnly &&
      !failed &&
      !pages[requestPage] &&
      (latestPage === undefined || latestPage.hasNext || requestPage < pages.length),
  );
  const incomplete = Boolean(
    !pickedOnly &&
      ((latestPage?.hasNext && mergedLength < (page + 1) * announcementPageSize) ||
        (failedPage !== undefined && failedPage === page)),
  );
  return {
    requestPage,
    requestNeeded,
    failed,
    blocked: incomplete && (requestNeeded || failed),
    hasMore: Boolean(
      !pickedOnly && (latestPage?.hasNext || mergedLength > (page + 1) * announcementPageSize),
    ),
  };
}
