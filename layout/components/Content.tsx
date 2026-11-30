import ScrollTop from "../../components/ScrollTop";

const Content = ({ children }: { children: React.ReactNode }) => {

    return (
        <>
            <div className="flex flex-col md:mb-0 flex-1">
                {children}
            </div>
            <ScrollTop />
        </>

    );
}

export default Content;