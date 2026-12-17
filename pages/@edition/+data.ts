export { data };
import { render } from "vike/abort";

export type Data = Awaited<ReturnType<typeof data>>
import type { customPageContext } from "../+onCreatePageContext";
import type { VolumeDataType } from "#root/types/manga";


const URL = import.meta.env.PUBLIC_ENV__BACKEND_URL

type Response = {
  data: VolumeDataType[]
}

async function data(pageContext: customPageContext) {
  const dataUrl = `${URL}/v1/manga/volumes?bunkoban=${pageContext.bunkoban}`
  let volumeRes: Response

  try {

    const response = await fetch(dataUrl);
    volumeRes = await response.json() as Response;

    if (response.status == 200) {

      return volumeRes.data as VolumeDataType[]
    } else if (response.status == 401) {
      throw render(401)
    } else {
      throw render(500)
    }

  } catch (err: any) {
    throw render(500)
  }
}