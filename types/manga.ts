export type ChapterDataType = {
    number: number;
    title: string;
    jpn: string;
}

export type VolumeDataType = {
    counter: number;
    number: number;
    title: string;
    cover: string;
    trans: string;
    jpn: string;
    chapters: ChapterDataType[];
}

export type PageDataType = {
    number: number;
    link: string;
    double: boolean;
    content: boolean;
}

export type ChapterResponseType = {
    pages: PageDataType[];
    next_limit: number;
}

export type CoverDataType = {
    volume: number;
    link: string;
}

export type ComparisonResponseType = {
    pages: PageDataType[];
    page_range: number[];
}