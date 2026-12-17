export { data };
export type Data = Awaited<ReturnType<typeof data>>
import { render } from "vike/abort";
import type { FormDataType } from "#root/types/filter";
import filterData from "../filterData";

type ResponseType = {
  data: FormDataType
}

async function data() {

  const dataUrl = `${import.meta.env.PUBLIC_ENV__BACKEND_URL}/v1/filter/populate`

  let filterRes: ResponseType
  try {
    const response = await fetch(dataUrl)
    filterRes = (await response.json()) as ResponseType

    if (response.status == 200) {
      const fetchedData = filterRes.data as FormDataType

      const FormData = filterData(fetchedData)

      return FormData
    } else if (response.status == 401) {
      throw render(401)
    } else {
      throw render(500)
    }

  } catch (err: any) {
    throw render(500)
  }
}