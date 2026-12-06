import { useData } from "vike-react/useData";
import type { Data } from "./+data";
import { usePageContext } from "vike-react/usePageContext";
import { getLoading, subscribe } from "../../../hooks/loadingState";
import { useState, useEffect } from "react";
import Carousel from "./sections/Carousel";
import { navigate } from "vike/client/router";


export default function Page() {
    const { urlParsed } = usePageContext()
    const { books } = useData<Data>()
    const [selectedBook, setSelectedBook] = useState<string | null>(null)

    const [loading, setLoadingState] = useState(getLoading())

    useEffect(() => {
        return subscribe(setLoadingState)
    }, [])

    const handleReadBook = (id: string) => {
        setSelectedBook(id)
    }

    useEffect(() => {
        if (selectedBook) navigate(`/books/${selectedBook}`)
    }, [selectedBook])

    
    return (
        <>
            <div className="mb-40 mt-10">
                <div className="flex justify-center items-stretch">
                    <div className="lg:basis-2/4">
                        {books.map(book => {
                            return (
                                <div key={`book-list-${book._id}`} className="flex not-last:mb-20">
                                    <div className="basis-1/2">
                                        <Carousel samples={[book.cover, ...book.samples]} id={book._id} />
                                    </div>
                                    <div className="basis-1/2 relative">
                                        <div className="absolute bottom-0 w-full px-5">
                                            <button
                                                onClick={() => handleReadBook(book._id)}
                                                className="bg-transparent border-link text-link btn w-full">
                                                {loading ?
                                                <span className="loading loading-spinner loading-sm mb-1"></span>
                                                :
                                                "read"
                                                }
                                            </button>
                                        </div>
                                        <div className="text-white text-center text-[1.5em]">
                                            <span className="underline decoration-dotted font-bold text-link">
                                                {book.short}
                                            </span>
                                        </div>
                                        <div className="text-white mx-5 mt-10">
                                            <ul className="book-desc">
                                                <li>
                                                    <label>
                                                        Title:
                                                    </label>
                                                    <span>
                                                        {book.title}
                                                    </span>
                                                </li>
                                                <li>
                                                    <label>
                                                        Japanese:
                                                    </label>
                                                    <span>
                                                        {book.jpn}
                                                    </span>
                                                </li>
                                                <li>
                                                    <label>
                                                        Year:
                                                    </label>
                                                    <span>
                                                        {book.year}
                                                    </span>
                                                </li>
                                                <li>
                                                    <label>
                                                        Publisher:
                                                    </label>
                                                    <span>
                                                        {book.publisher}
                                                    </span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

        </>
    )
}