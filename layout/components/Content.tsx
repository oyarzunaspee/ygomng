import ScrollTop from "../../components/ScrollTop";
import EBegging from "../../components/EBegging";
import { usePageContext } from "vike-react/usePageContext";

const Content = ({ children, isChapterPage }: { children: React.ReactNode, isChapterPage: RegExpMatchArray | null }) => {
    const { abortStatusCode } = usePageContext()

    return (
        <>
            {(!isChapterPage && !abortStatusCode) &&
                <EBegging />
            }
            <div className="flex flex-col md:mb-0 flex-1">
                {children}
            </div>
            <ScrollTop />
        </>

    );
}

export default Content;