export type ChapterData = {
    number: number;
    title: string;
    jpn: string;
}

export type VolumeData = {
    counter: number;
    number: number;
    title: string;
    cover: string;
    trans: string;
    jpn: string;
    chapters: ChapterData[];
}

export type VolumeResponse = {
    status: number;
    volumes: VolumeData[];
}

export type PageData = {
    number: number;
    link: string;
    double: boolean;
    content: boolean;
}

export type ChapterResponse = {
    status: number;
    pages: PageData[];
    next_limit: number;
}

export type CoverData = {
    volume: number;
    link: string;
}

export type CoverResponse = {
    status: number;
    covers: CoverData[];
}