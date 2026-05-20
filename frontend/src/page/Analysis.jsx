import ClassSummaryPage from "./ClassSummaryPage";
import GraphPage from "./graphPage";
import StudentAnalysisPage from "./StudentAnalysisPage";
function Analysis(){
    return(
        <>
            <ClassSummaryPage />
            <hr />
            <StudentAnalysisPage />
            <hr />
            <GraphPage/>
        </>
    );
}
export default Analysis;