export { data };
import { render } from "vike/abort";

export type Data = Awaited<ReturnType<typeof data>>
import type { customPageContext } from "../+onCreatePageContext";
import type { VolumeResponse } from "./types";


const URL = import.meta.env.PUBLIC_ENV__BACKEND_URL

async function data(pageContext: customPageContext) {
  const dataUrl = `${URL}/v1/manga/volumes?bunkoban=${pageContext.bunkoban}`
  let volumeRes: VolumeResponse

  try {

    const response = await fetch(dataUrl);
    volumeRes = await response.json() as VolumeResponse;

    if (response.status == 200) {

      return volumeRes
    } else if (response.status == 401) {
      throw render(401)
    } else {
      throw render(500)
    }

  } catch (err: any) {
    console.log(err.json())
    throw render(err._pageContextAbort.abortStatusCode)
  }
}