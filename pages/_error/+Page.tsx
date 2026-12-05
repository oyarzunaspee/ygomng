// external libraries
import { usePageContext } from "vike-react/usePageContext";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/solid";
import { navigate } from "vike/client/router";
// components
import ErrorComponent from "../../components/Error";

export default function Page() {
  const { is404, abortStatusCode } = usePageContext();

  let errorTitle;
  let errorAction = "back home"

  if (abortStatusCode === 401) {
    errorTitle = "not available rn"
  } else if (is404) {
    errorTitle = "page not found"
    errorAction = "go back"
  } else if (abortStatusCode === 500) {
    errorTitle = "something went wrong"
  } else {
    errorTitle = "idk let's pray"
  }

  const handleBackHome = () => {
    if (is404 || abortStatusCode === 401) {
      window.history.back()
    } else {
      navigate("/original")
    }
  }



  return (
    <>
      <ErrorComponent
        handleError={handleBackHome}
        error={errorTitle}
        action={errorAction}
        back
      >
        <>
        {abortStatusCode === 500 &&
          <a href="https://kbsta.straw.page" rel="noopener noreferrer" className="mt-5 underline-offset-5 underline text-link">
            <span>
              shoot me a message
            </span>
            <ArrowTopRightOnSquareIcon className="size-6 inline ml-2" />
          </a>
        }
        </>
      </ErrorComponent>

    </>
  );
}
