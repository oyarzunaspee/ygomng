import { useAppSelector } from "../../../../../store/hooks";
import { useMediaQuery } from "../../../../../hooks/mediaQuery";
import {
    ComparisonItem,
    ComparisonHandle,
    Comparison
} from "../../../../../components/shadcn/components/ui/comparison";
import type { PageData } from "../types";

const PageComparison = ({ page, comparePages, i }: { page: PageData, comparePages?: Partial<PageData>[], i: number }) => {

    const isLG = useMediaQuery();
    const screenAdjustPage = useAppSelector((state) => state.isScreenAdjusted.value)


    return (

        <div className="basis-full" style={{ order: page.number }} >
            <div className="lg:flex justify-center">
                <div className={`lg:basis-1/2 ${isLG && screenAdjustPage ? "" : "bg-white"}`}>
                    <Comparison className={`${isLG && screenAdjustPage ? "aspect-4/5" : "aspect-2/3"}`}>
                        <ComparisonItem position="start">
                            <img
                                className={`object-cover 
                                ${isLG && screenAdjustPage ? "h-screen" : "size-full border-b-2 border-dotted border-link"}`}
                                src={page.link}
                            />
                        </ComparisonItem>
                        <ComparisonItem position="end">
                            <img
                                className={`object-cover 
                                
                                ${isLG && screenAdjustPage ? "h-screen" : "size-full border-b-2 border-dotted border-link"}`}
                                src={comparePages ? comparePages[i - 1]?.link : ""}
                            />
                        </ComparisonItem>
                        <ComparisonHandle />
                    </Comparison>
                </div>
            </div>
        </div>

    )
}

export default PageComparison;