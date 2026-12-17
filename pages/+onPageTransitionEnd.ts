import { setLoading } from "#root/hooks/loadingState";

export async function onPageTransitionEnd() {
  setLoading(false)
  console.log("Page transition end");
}
