import type { FetchedFormDataType } from "#root/types/filter";


const filterData = (fetchedData: FetchedFormDataType) => {


    const FilterData = {
        ...fetchedData,
        tabData: {
          volumes: ["bunkoban", "saga"],
          chapters: ["arc", "duel", "characters"],
          pages: ["page_filter"]
        },
        characterList: fetchedData.groups.flatMap(group => group["characters"].map(({ short }) => short)),
        pageFilterList: fetchedData.page.flatMap(item => item),
        editionExcludedPageFilters: {
            bunkoban: ["extra_illust", "game"],
            original: ["tarot"]
        }
    }
    return FilterData;
}

export default filterData;