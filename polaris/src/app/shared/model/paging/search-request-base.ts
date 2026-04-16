export type SortDir = 'asc' | 'desc';

export interface SortRequest {
  sortBy?: string | null;
  sortDir?: SortDir;
}

export interface SearchRequestBase {
  page: number;
  pageSize: number;
  sort?: SortRequest;
}
