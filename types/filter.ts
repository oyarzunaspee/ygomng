export type ArcType = {
  name: string;
  number: number;
}

export type PageFilterDataType = {
  query: string;
  name: string;
}

export type CharacterType = {
  short: string;
  name: string;
  eng: string | null;
  alt: string | null;
}

export type CharacterGroupType = {
  group: (string | number)[];
  characters: CharacterType[];
}

export type TabType = "volumes" | "chapters" | "pages"

export type FetchedFormDataType = {
  saga: string[];
  arc: ArcType[];
  duel: string[];
  groups: CharacterGroupType[];
  page: PageFilterDataType[];
}

export type FormDataType = FetchedFormDataType & {
  tabData: {
    "volumes": string[],
    "chapters": string[],
    "pages": string[]
  };
  characterList: string[];
  pageFilterList: string[];
  editionExcludedPageFilters: {
    "bunkoban": string[],
    "original": string[]
  };
}

export type RequestFormType = {
  bunkoban: boolean;
  saga: string | null;
  arc: number[] | null;
  duel: string[] | null;
  characters: string[] | null;
  page_filter: string | null;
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