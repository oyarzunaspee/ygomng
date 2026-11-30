import { ExclamationCircleIcon } from "@heroicons/react/24/outline";

const ResultError = () => {
    return (
        <div className="flex justify-center text-link">
            <div>
                <ExclamationCircleIcon className="size-10 " />
                <div className="flex justify-center">error</div>
            </div>
        </div>
    )
}

export default ResultError;