// external libraries
import { usePageContext } from "vike-react/usePageContext";
import { useData } from "vike-react/useData";
import { useState, useEffect } from "react";
// internal hooks
import { getLoading, subscribe } from "../../hooks/loadingState";
// redux
import { useGetVolumeCoversQuery } from "../../store/api/mangaApi";
// types
import type { customPageContext } from "../+onCreatePageContext";
import type { Data } from "./+data";
// components
import List from "./sections/List";
import Card from "./sections/Card";
import Switch from "./sections/Switch";



export default function Page() {
  const [listing, setListing] = useState(false)
  const { bunkoban } = usePageContext() as customPageContext

  const { currentData, isSuccess} = useGetVolumeCoversQuery({ bunkoban: bunkoban }, { refetchOnMountOrArgChange: true })

  const [loading, setLoadingState] = useState(getLoading())
  const [clickedChapter, setClickedChapter] = useState(0)

  useEffect(() => {
    return subscribe(setLoadingState)
  }, [])

  useEffect(() => {
    if (!loading) {
      setClickedChapter(0)
    }
  }, [loading])



  const { volumes } = useData<Data>()

  const props = {
    loading: loading,
    clickedChapter: clickedChapter,
    setClickedChapter: setClickedChapter
  }


  return (
    <div className="md:flex justify-center">
      <div className="lg:basis-1/2 md:basis-7/9 mb-30">
        <Switch
          listing={listing}
          setListing={setListing}
          bunkoban={bunkoban}
          loading={loading} />


        <div className="pb-5">
          {listing ?
            <List
              volumes={volumes}
              loading={loading}
              clickedChapter={clickedChapter}
              setClickedChapter={setClickedChapter}
            />
            :
            <Card
              volumes={volumes}
              covers={currentData?.covers ?? []}
              loading={loading}
              clickedChapter={clickedChapter}
              setClickedChapter={setClickedChapter}
            />
          }
        </div>
      </div>
    </div>
  )
}