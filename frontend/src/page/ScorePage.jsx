import React from "react";
import { useEffect , useState } from "react";

function ScorePage({students}) {
    // 성적 등록 state
    const[ studentId, setStudentId ] = useState("");
    const[ pythonScore, setPythonScore ] = useState("");
    const[ numpyScore, setNumpyScore ] = useState("");
    const[ pandasScore, setPandasScore ] = useState("");
    const[ javaScore, setJavaScore ] = useState("");
    const[ projectScore, setProjectScore ] = useState("");

    // 성적 목록 state
  
    const [ scores, setScores ] = useState([]);

    const API_URL = "http://localhost:8000";

    // 등록된 학생 전체 조회
    const getStudents = async () => {
        const response = await fetch(`${API_URL}/students`);
        const data = await response.json();
        setStudents(data)
    };

    // 등록된 성적 목록 조회
    const getScores = async () => {
        const response = await fetch(`${API_URL}/scores`);
        const data = await response.json();
        setScores(data);
    }

    // 성적 저장하기
    const addScore = async () => {
        if( studentId === ""){
            alert("학생을 선택하시요"); return;
        }

        const scoreData = {
            student_id : Number(studentId),
            python_score : Number(pythonScore),
            numpy_score : Number(numpyScore),
            pandas_score : Number(pandasScore),
            java_score : Number(javaScore),
            project_score : Number(projectScore)
        };
       
        const response = await fetch(`${API_URL}/scores`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify(scoreData)
        });
        const result = await response.json();
        if(!response.ok){
            alert(result.message); return;
        }
        setStudentId(""); setPythonScore(""); setNumpyScore(""); setPandasScore(""); setProjectScore(""); setJavaScore("");

        getScores();
    }

    useEffect( () => {
       
        getScores();

    }, [] );
  return (
    <div>
      {/* 제목 영역 */}
      <header>
        <h1>성적 입력/조회</h1>
        <p>학생별 과목 점수를 입력하고 평균 점수를 확인할 수 있습니다.</p>
      </header>

      {/* 학생 선택 영역 */}
      <section>
        <h2>학생 선택</h2>

        <select value={studentId}
         onChange={(e)=>setStudentId(e.target.value)}>
         { students.map((std) => (
          <option key = {std.id} value={std.id}>
            {std.name}
          </option>
          
        ))}

        </select>

        <button>조회</button>
      </section>

      {/* 선택 학생 정보 */}
      <section>
        <h2>선택 학생 정보</h2>

        <ul>
          <li>이름 : 김민수</li>
          <li>반/팀 : 1반 / A팀</li>
          <li>등록일 : 2025-05-14</li>
        </ul>
      </section>

      {/* 성적 입력 영역 */}
      <section>
        <h2>성적 입력</h2>

        <table border="1">
          <thead>
            <tr>
              <th>과목</th>
              <th>점수</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Python</td>
              <td>
                <input type="number" 
                placeholder="점수 입력" 
                onChange={(e) => setPythonScore(e.target.value) } className="border"/>
              </td>
            </tr>

            <tr>
              <td>NumPy</td>
              <td>
                <input type="number"   placeholder="점수 입력" 
                onChange={(e) => setNumpyScore(e.target.value) } className="border"/>
              </td>
            </tr>

            <tr>
              <td>Pandas</td>
              <td>
                <input type="number"  placeholder="점수 입력" 
                onChange={(e) => setPandasScore(e.target.value) } className="border"/>
              </td>
            </tr>

            <tr>
              <td>Java</td>
              <td>
                <input type="number"  placeholder="점수 입력" 
                onChange={(e) => setJavaScore(e.target.value) } className="border"/>
              </td>
            </tr>

            <tr>
              <td>Project</td>
              <td>
                <input type="number"  placeholder="점수 입력" 
                onChange={(e) => setProjectScore(e.target.value) }className="border"/>
              </td>
            </tr>
          </tbody>
        </table>

        {/* 평균 점수 */}
        <div>
          <h3>평균 점수</h3>
          <p>87.00 점</p>
        </div>

        {/* 버튼 */}
        <div>
          <button type="button" onClick={addScore} className="border w-30 bg-green-700 text-white">저장</button>
          <button>초기화</button>
        </div>
      </section>

      {/* 성적 조회 목록 */}
      <section>
        <h2>성적 조회 목록</h2>

        {/* 검색 영역 */}
        <div>
          <select>
            <option>전체 학생</option>
          </select>

          <input type="text" placeholder="이름으로 검색" />

          <button>검색</button>
        </div>

        {/* 성적 테이블 */}
        <table border="1">
          <thead>
            <tr>
              <th>번호</th>
              <th>이름</th>
              <th>Python</th>
              <th>NumPy</th>
              <th>Pandas</th>
              <th>Java</th>
              <th>Project</th>
              <th>총점</th>
              <th>평균 점수</th>
              <th>등록일</th>
              <th>수정</th>
            
            </tr>
          </thead>

          <tbody>
            { scores.map((score)=>(
                <tr key = {score.id}>
              <td className="text-center">{score.student_id}</td>
              <td className="text-center">{score.student_name}</td>
              <td className="text-center">{score.python_score}</td>
              <td className="text-center">{score.numpy_score}</td>
              <td className="text-center">{score.pandas_score}</td>
              <td className="text-center">{score.java_score}</td>
              <td className="text-center">{score.project_score}</td>
              <td className="text-center">{score.total_score}</td>
              <td className="text-center">{score.avg_score}</td>
              <td className="text-center">{score.create_at}</td>
              <td>
                <button type="button">수정</button>
                <button type="button">삭제</button>
              </td>
            </tr>))}

          </tbody>
        </table>
      </section>
    </div>
  );
}

export default ScorePage;