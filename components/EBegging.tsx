import IsonoPNG from "#root/assets/ebegging.png";
import JonouchiPNG from "#root/assets/ebegging-sm.png";
import { useMediaQuery } from "#root/hooks/mediaQuery";
import * as Sentry from "@sentry/react";

const ENV = import.meta.env.PUBLIC_ENV__ENV

if (ENV === "prod") {
    Sentry.init({
      dsn: import.meta.env.PUBLIC_ENV__SENTRY_DSN
    });
}

const EBegging = () => {
    const isLG = useMediaQuery()
    const paypalURL = import.meta.env.PUBLIC_ENV__PAYPAL

    const handleOpenPaypal = () => {
        if (ENV === "prod") {
            Sentry.logger.info("E-Begging clicked")
        }
        window.open(paypalURL, "_blank")
    }
    return (
        <>
            <div className={`absolute ${isLG ? "right-0 top-1" : "right-3 top-3"} z-20`}>
                <button onClick={handleOpenPaypal} className="cursor-pointer">
                    <img src={isLG ? IsonoPNG : JonouchiPNG} alt="" className={isLG ? "h-35" : "h-10"} />
                    <div className={`${isLG ? "text-right" : "text-center"} tracking-wide mr-1`}>
                        <small className="text-link">
                            ( e-begging )
                        </small>
                    </div>

                </button>
            </div>
        </>
    )
}

export default EBegging;