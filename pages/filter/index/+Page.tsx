// external libraries
import { useData } from "vike-react/useData";
// types
import type { Data } from "./+data";
// components
import FilterTabSection from "./sections/tabs/TabSection";
import FormBase from "./sections/form/FormBase";
import FilteredResults from "./sections/results/FilteredResult";

export default function Page() {
    const { filterData } = useData<Data>()
    return (
        <div className="md:flex justify-center mb-30">
            <div className="lg:basis-1/2">
                <div className="tabs tabs-lift mt-10 flex px-5 mb-10 text-white">

                    {/* tabs */}
                    <FilterTabSection />

                    {/* form */}
                    <FormBase />

                </div>
                {/* results */}
                <FilteredResults />
            </div>
        </div>
    )

}