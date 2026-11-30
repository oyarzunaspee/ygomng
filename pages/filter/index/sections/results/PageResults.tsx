import type { PageFilterData } from "../../../types";

interface PageResultProps {
    pageData: PageFilterData[]
    bunkoban: string
}

const PageResult = ({ pageData, bunkoban }: PageResultProps) => {
    return (
        <>
            <div className="">
                {pageData.map(page => {
                    return (
                        <img key={`page-result-list-${page.volume_counter}-${page.chapter_number}-${page.number}`} src={page.link} alt="" className="" />
                    )
                })}
            </div>
        </>
    )
}

export default PageResult;