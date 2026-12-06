export { guard }

import { render } from "vike/abort";
import type { PageContext } from "vike/types";
import { redirect } from "vike/abort";


async function guard(pageContext: PageContext) {

    const filter = pageContext.urlParsed.pathnameOriginal.startsWith("/filter")
    const books = pageContext.urlParsed.pathnameOriginal.startsWith("/books")
    const bunkoban = ["original", "bunkoban"].includes(pageContext.routeParams.edition)

    if (!bunkoban && !filter && !books) {
        throw render(404)
    }

    const searchItems = Object.keys(pageContext.urlParsed.search)

    if (filter && (searchItems.length > 0 && searchItems.length <= 2)) {
        throw redirect("/filter")
    }

}