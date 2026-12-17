import { ArrowPathIcon, ArrowUturnLeftIcon } from "@heroicons/react/24/outline";
import { MouseEventHandler } from "react";
import donPNG from "#root/assets/don.png"

const ErrorComponent = ({error, handleError, action, back, children}: 
    {error: string, handleError: MouseEventHandler<HTMLDivElement>, action: string, back?: boolean, children?: React.ReactNode}) => {

    return (
        <div className="h-screen w-full justify-center flex">
            <div
                onClick={handleError}
                className="self-center cursor-pointer">
                <img src={donPNG} alt="error" className="self-center w-50" />
                <div className="text-center text-link mt-3">
                    {error}
                </div>
                <div className="text-center text-xl text-link p-3">
                    {action}
                    {back ?
                    <ArrowUturnLeftIcon className="size-5 inline ml-2" />
                    :
                    <ArrowPathIcon className="size-5 inline ml-2" />
                    }
                </div>
                {children}
            </div>

        </div>
    )
}

export default ErrorComponent;