import { useData } from "vike-react/useData";
import type { Data } from "./+data";
import { useScrollVisibility } from "../../../hooks/scrollFade";
import { useOutsideClick } from "../../../hooks/outsideClick";
import { useState, useEffect } from "react";
import { useUpdateBookPagesMutation } from "../../../store/api/bookApi";
import { usePageContext } from "vike-react/usePageContext";
import AddChapter from "./AddChapter";

export default function Page() {
    const {routeParams} = usePageContext()

    const [performUpdateBook, result] = useUpdateBookPagesMutation()

    const [doubleList, setDoubleList] = useState<number[]>([])
    const [blankList, setBlankList] = useState<number[]>([])
    const [contentList, setContentList] = useState<number[]>([])
    const [chapterCoverList, setChapterCoverList] = useState<number[]>([])
    const [indexList, setIndexList] = useState<number[]>([])
    const [interviewList, setInterviewList] = useState<number[]>([])
    const [designSheetList, setDesignSheetList] = useState<number[]>([])
    const [fullIllustList, setFullIllustList] = useState<number[]>([])
    const [bookCoverList, setBookCoverList] = useState<number[]>([])
  


    const data = useData<Data>()


    const fields = {
        "double": setDoubleList, 
        "blank": setBlankList, 
        "content": setContentList, 
        "chapterCover": setChapterCoverList, 
        "index": setIndexList, 
        "interview": setInterviewList, 
        "designSheet": setDesignSheetList,
        "fullIllust": setFullIllustList,
        "bookCover": setBookCoverList
    }

    const handleSavePages = () => {
        
        performUpdateBook({
            bookID: routeParams.book,
            body: {
                double: doubleList,
                blank: blankList,
                chapter_cover: chapterCoverList,
                index: indexList,
                interview: interviewList,
                design_sheet: designSheetList,
                full_illust: fullIllustList,
                book_cover: bookCoverList

            }
        }).unwrap().then(() => console.log(result.data))
        

        

    }

    const handleChangeInput = (a: string, b: number) => {

        fields[a](prev => prev.includes(b) ? prev.filter((s) => s !== b) : [...prev, b])
    }

    return (
        <div className="mb-40">
        <AddChapter />
            {data.book.pages.map(page => {
                return (
                    <>
                        <div className="flex justify-center">
                            <div className="basis-1/3">
                                <h1 className="text-[3em] text-white">
                                    {page.number}
                                </h1>
                                <ul className="text-white">
                                    {Object.keys(fields).map(field => {
                                        return (
                                            <li>
                                                <label htmlFor={field}>
                                                    {field}
                                                    <input
                                                        onChange={() => handleChangeInput(field, page.number)}
                                                        type="checkbox" />
                                                </label>
                                            </li>
                                        )
                                    })}
                                </ul>
                                <img src={page.get_full_link} className="" alt="" />
                                <br />
                            </div>
                        </div>

                    </>

                )
            })}

            <button 
            onClick={handleSavePages}
            className="btn bg-yellow-500 p-10 text-xl ">
                SEND
            </button>
        </div>
    )
}