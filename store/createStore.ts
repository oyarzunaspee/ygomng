// external libraries
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import type { PageContext } from "vike/types";
// redux
import jumpToChapterSlice from "./slices/jumpToChapter";
import pageMenuSlice from "./slices/pageMenu";
import maxNextChapterSlice from "./slices/maxNextChapter";
import currentOpenFilterTabSlice from "./slices/currentOpenFilterTab";
import isScreenAdjustedSlice from "./slices/isScreenAdjusted";
import cachedFiltersByTabSlice from "./slices/cachedFiltersByTab";
import requestedQueriesPresentSlice from "./slices/requestedQueriesPresent";
import type { TabType } from "../pages/filter/types";


import { authApi } from "./api/authApi";
import { mangaApi } from "./api/mangaApi";
import { filterApi } from "./api/filterApi";
import { booksApi } from "./api/bookApi";

const reducer = combineReducers({
  [mangaApi.reducerPath]: mangaApi.reducer,
  [authApi.reducerPath]: authApi.reducer,
  [filterApi.reducerPath]: filterApi.reducer,
  [booksApi.reducerPath]: booksApi.reducer,
  pageMenu: pageMenuSlice,
  jumpToChapter: jumpToChapterSlice,
  maxNextChapter: maxNextChapterSlice,
  currentOpenFilterTab: currentOpenFilterTabSlice,
  isScreenAdjusted: isScreenAdjustedSlice,
  cachedFiltersByTab: cachedFiltersByTabSlice,
  requestedQueriesPresent: requestedQueriesPresentSlice
})


const createStore = (pageContext: PageContext) => {
  const query = pageContext.urlParsed.searchOriginal
  const search = pageContext.urlParsed.search

  const ssrState = {
        currentOpenFilterTab: {
            value: search.tab as TabType ?? "chapters"
        },
        cachedFiltersByTab: {
            value: {
                volumes: "",
                chapters: "",
                pages: "",
                ...(search.tab && query ? { [search.tab]: query } : {})
            }
        }
    }

    const preloadedState = pageContext.isClientSide
        ? pageContext.redux?.ssrState
        : {
            ...ssrState
        }

  return configureStore({
    reducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: { pageContext }
        },
      }).concat(authApi.middleware, mangaApi.middleware, filterApi.middleware, booksApi.middleware),
  })
}

export { createStore };