import * as Sentry from "@sentry/react";
import type { Config } from "vike/types";

const ENV = import.meta.env.PUBLIC_ENV__ENV

if (ENV === "prod") {
    Sentry.init({
      dsn: import.meta.env.PUBLIC_ENV__SENTRY_DSN
    });
}

 
export const onError: Config['onError'] = (error) => {
    if (ENV === "prod") {
        Sentry.captureException(error)
    }
}