import { useData } from "vike-react/useData";
import type { Data } from "./+data";
import { useScrollVisibility } from "../../../hooks/scrollFade";
import { useOutsideClick } from "../../../hooks/outsideClick";
import { useState, useEffect } from "react";

export default function Page() {

    const data = useData<Data>()



    return (
       <>
       {data.book.pages.map(page => {
        return (
            <>
            <div className="flex justify-center">
                <div className="basis-1/3">
            <h1 className="text-[3em] text-white">
                {page.number}
            </h1>
            <img src={page.get_full_link} className="" alt="" />
            <br />
                </div>
            </div>

            </>
            
        )
       })}
       </>
    )
}