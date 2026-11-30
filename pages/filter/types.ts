import type { VolumeData, ChapterData, PageData } from "../@edition/types";

export type Arc = {
  name: string;
  number: number;
}

export type PageFilters = {
  query: string;
  name: string;
}

export type CharacterType = {
  short: string;
  name: string;
  eng: string | null;
  alt: string | null;
}

export type GroupType = {
  group: (string | number)[];
  characters: CharacterType[];
}

export type TabType = "volumes" | "chapters" | "pages"

export type FilterType = {
  saga: string[];
  arc: Arc[];
  duel: string[];
  groups: GroupType[];
  page: PageFilters[];
}

export type DataFilterType = FilterType & {
  tabData: {"volumes": string[], "chapters": string[], "pages": string[]};
  characterList: string[];
  pageFilterList: string[];
  editionExcludedPageFilters: {"bunkoban": string[], "original": string[]}
}

export type DataFilterResponse = {
  status: number;
  filterData: DataFilterType;

}

export type FilterResponse = {
  status: number;
  filters: FilterType;
}

export type FormType = {
  bunkoban: boolean;
  saga: string | null;
  arc: number[] | null;
  duel: string[] | null;
  characters: string[] | null;
  page_filter: string | null;
}

export type ResultType = | { results: Partial<VolumeData>[] } | { results: Partial<ChapterData>[] } | { results: Partial<PageData>[] }

export type ResponseResultType = ResultType & {
  status: number;
}

export type ResponseVolumeChaptersType = {
  status: number;
  chapters: ChapterData[];
}

export type PageFilterData = {
  number: number;
  link: string;
  volume_counter: number;
  volume_title: string;
  chapter_number: number;
  chapter_title: string;
}

export type FiltersByTab = {
  volumes: string
  chapters: string
  pages: string
}