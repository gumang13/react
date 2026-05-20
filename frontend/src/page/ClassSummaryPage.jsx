import { useState } from "react";

function ClassSummaryPage(){
    const[summary , setSummary] = useState(null);
    
    const requestAnalysis = async () => {
        const response = await fetch("http://localhost:8000/analysis/class-summary");
        const data = await response.json();
        if (!response.ok){   // 요청에 오류가 있다면
            alert(data);
            return
        }
        setSummary(data);
    };

    return(
        <div>
           
           <div className="page-header">
        <h1>반 전체 통계</h1>
        <p>
          선택한 반의 전체 학생 통계를 한눈에 확인할 수 있습니다.
        </p>
      </div>

      {/* 조회 조건 */}
      <div className="flex justify-content">
        <select>
          <option>1학년</option>
          <option>2학년</option>
          <option>3학년</option>
        </select>

        <select>
          <option>1반</option>
          <option>2반</option>
          <option>3반</option>
        </select>

        <button type="button" onClick={requestAnalysis}>조회</button>
      </div>

      {/* 통계 카드 */}
      <div className="card-container flex justify-around">
        <div className="card">
          <h3>전체 학생 수</h3>
          <p>{summary ? summary.total_student : 0}명</p>
        </div>

        <div className="card">
          <h3>반 평균 점수</h3>
          <p>{summary ? summary.avg_score : 0} 점</p>
        </div>

        <div className="card">
          <h3>평균 출석률</h3>
          <p>{summary ? summary.avg_attend_rate: 0}%</p>
        </div>

       
      </div>

      {/* 과목별 최고점 최저점 */}
      <div className="table-box">
        <h2>과목별 최고점 / 최저점</h2>

        <table>
          <thead>
            <tr>
              <th>과목</th>
              <th>최고 점수</th>
             
              <th>최저 점수</th>
             
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Python</td>
              <td>{summary ? summary.python_max : 0}</td>
              
              <td>{summary ? summary.python_min : 0}</td>
             
            </tr>

            <tr>
              <td>NumPy</td>
              <td>{summary ? summary.numpy_max : 0}</td>
              
              <td>{summary ? summary.numpy_min : 0}</td>
              
            </tr>

            <tr>
              <td>Pandas</td>
              <td>{summary ? summary.pandas_max : 0}</td>
              
              <td>{summary ? summary.pandas_min : 0}</td>
              
            </tr>

            <tr>
              <td>Java</td>
              <td>{summary ? summary.java_max : 0}</td>
              
              <td>{summary ? summary.java_min : 0}</td>
              
            </tr>

            <tr>
              <td>Project</td>
              <td>{summary ? summary.project_max : 0}</td>
            
              <td>{summary ? summary.project_min : 0}</td>
              
            </tr>
          </tbody>
        </table>
      </div>
        </div>
    );
}
export default ClassSummaryPage;
