const ResultsLoading = () => {
    return (
        <div className="lg:p-5 mb-30">
            <div className="w-full animate-pulse lg:rounded-lg bg-yamier p-5">
                <div className="flex  space-x-4">
                    <div className="flex-1 space-y-6 py-1">
                        <div className="h-2 rounded bg-link opacity-30"></div>
                        <div className="space-y-3">
                            <div className="grid grid-cols-3 gap-4">
                                <div className="col-span-2 h-2 rounded bg-link opacity-30"></div>
                                <div className="col-span-1 h-2 rounded bg-link opacity-30"></div>
                            </div>
                            <div className="h-2 rounded bg-link opacity-30"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ResultsLoading;