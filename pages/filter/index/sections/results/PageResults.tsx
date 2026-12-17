import { useRef, useEffect } from "react";
import type { PageFilterData } from "#root/types/filter";

interface PageResultProps {
    pageData: PageFilterData[]
    bunkoban: string
}

const PageResult = ({ pageData, bunkoban }: PageResultProps) => {
    const pageResultRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
            if (pageData) {
                pageResultRef.current?.scrollIntoView({ behavior: "smooth" })
            }
        }, [pageData])
    
    return (
        <>
            <div ref={pageResultRef} className="">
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