import { useState } from "react";
import { useSwipeable } from 'react-swipeable';
import { useMediaQuery } from "../../../../hooks/mediaQuery";
import { ChevronDoubleLeftIcon, ChevronDoubleRightIcon } from "@heroicons/react/24/outline";
import { ArrowRightCircleIcon, ArrowLeftCircleIcon } from "@heroicons/react/24/solid";

const Carousel = ({ samples, id }: { samples: string[], id: string }) => {
    const [carouselCounter, setCarouselCounter] = useState(0)
    const isLG = useMediaQuery()

    const cond_prev = carouselCounter > 0
    const cond_next = carouselCounter >= 0 && carouselCounter < samples.length - 1
    const handlers = useSwipeable({
        onSwipedRight: () => setCarouselCounter(cond_prev ? carouselCounter + -1 : 0),
        onSwipedLeft: () => setCarouselCounter(cond_next ? carouselCounter + 1 : 0)
    });

    const handleCarouselChange = (index: number) => {
        setCarouselCounter(index)
    }

    return (
        <>
            <div className="flex relative">
                <ul className="absolute bottom-5 flex w-full justify-center lg:gap-5 gap-3">
                    {samples.map((item, index) => {
                        return (
                            <li 
                            key={`book-sample-selector-${id}-${index}`}
                            onClick={() => handleCarouselChange(index)}
                            className={`lg:size-7 size-5 bg-white rounded-full opacity-90 cursor-pointer
                            ${carouselCounter === index ? "outline-3 outline-link" : ""}    
                            `}></li>
                        )
                    })}
                </ul>
                <div className="flex aspect-2/3" {...handlers}>
                    {samples.map((img, index) => {
                        return (
                            <img src={img}
                                key={`sample-list-book-${id}-${index}`}
                                className={`h-full object-cover object-left
                                ${index === carouselCounter ? "w-full" : "max-w-0"}
                                transition-w ease-in-out duration-300
                                `}
                            />
                        )
                    })}
                </div>

            </div>



        </>
    )
}

export default Carousel;