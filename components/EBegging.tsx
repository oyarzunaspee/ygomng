import IsonoPNG from "../assets/ebegging.png";
import JonouchiPNG from "../assets/ebegging-sm.png"
import { useMediaQuery } from "../hooks/mediaQuery";
import { navigate } from "vike/client/router";

const EBegging = () => {
    const isLG = useMediaQuery()
    const paypalURL = "https://www.paypal.me/ygopics"
    return (
        <>
            <div className={`absolute ${isLG ? "right-0 top-1" : "right-3 top-3"} z-20`}>
                <a href={paypalURL} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
                    <img src={isLG ? IsonoPNG : JonouchiPNG} alt="" className={isLG ? "h-35" : "h-10"} />
                    <div className={`${isLG ? "text-right" : "text-center"} tracking-wide mr-1`}>
                        <small className="text-link">
                            ( e-begging )
                        </small>
                    </div>

                </a>
            </div>
        </>
    )
}

export default EBegging;