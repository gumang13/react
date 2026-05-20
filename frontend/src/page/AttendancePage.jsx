import React from "react";
import { useEffect,useState } from "react";

function AttendancePage({students}) {

    // 출결 등록 state
    const [studentId,setStudentId ]=useState("");
    const [attend,setAttend]=useState("");
    const [late,setLate]=useState("");
    const [absent,setAbsent]=useState("");
    const [earlyLeave , setEarlyLeave] = useState("");

    const [ attends , setAttends] = useState([]);
    const API_URL = "http://localhost:8000";

       // 등록된 학생 전체 조회
    const getStudents = async () => {
        const response = await fetch(`${API_URL}/students`);
        const data = await response.json();
        setStudents(data)
    };

        // 출결 조회
    const getAttends = async () => {
        const response = await fetch(`${API_URL}/attend`);
        const data = await response.json();
        setAttends(data)
    }

        // 출결 등록
    const addAttend = async () => {
        if( studentId === ""){
            alert("학생을 선택하시요"); return;
        }
        const attendData={
            student_id : Number(studentId),
            attend : Number(attend),
            late : Number(late),
            absent : Number(absent),
            early_leave : Number(earlyLeave)
        }
        const response = await fetch(`${API_URL}/attend`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify(attendData)
        });
        const result = await response.json();
        if(!response.ok){
            alert(result.message); return;
        }
        setStudentId(""); setAttend(""); setLate(""); setAbsent(""); setEarlyLeave("");
        getAttends();
    }
    useEffect(() => {
      
        getAttends();

    }, [] );

  return (
    <div style={styles.container}>
      {/* 페이지 제목 */}
      <div style={styles.header}>
        <h1 style={styles.title}>출석 입력/조회</h1>
        <p style={styles.description}>
          학생별 출석, 지각, 결석, 조퇴 정보를 입력하고 출석률을 확인할 수 있습니다.
        </p>
      </div>

      {/* 학생 선택 */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>학생 선택</h2>

        <div style={styles.searchRow}>
          <select style={styles.select} value={studentId}
          onChange={(e) => setStudentId(e.target.value)}>
            { students.map((std) => (
          <option key = {std.id} value={std.id}>
            {std.name}
          </option>
        ))}
          </select>

          <button style={styles.primaryButton}>조회</button>
        </div>
      </div>

      <div style={styles.content}>
        {/* 출석 입력 */}
        <div style={styles.leftCard}>
          <h2 style={styles.cardTitle}>출석 정보 입력</h2>

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>구분</th>
                <th style={styles.th}>횟수</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td style={styles.td}>출석</td>
                <td style={styles.td}>
                  <input
                    type="number"
                    placeholder="출석 횟수"
                    onChange={(e) => setAttend(e.target.value)}
                    style={styles.input}
                  />
                </td>
              </tr>

              <tr>
                <td style={styles.td}>지각</td>
                <td style={styles.td}>
                  <input
                    type="number"
                    placeholder="지각 횟수"
                    onChange={(e) => setLate(e.target.value)}
                    style={styles.input}
                  />
                </td>
              </tr>

              <tr>
                <td style={styles.td}>결석</td>
                <td style={styles.td}>
                  <input
                    type="number"
                    placeholder="결석 횟수"
                    onChange={(e) => setAbsent(e.target.value)}
                    style={styles.input}
                  />
                </td>
              </tr>

              <tr>
                <td style={styles.td}>조퇴</td>
                <td style={styles.td}>
                  <input
                    type="number"
                    placeholder="조퇴 횟수"
                    onChange={(e) => setEarlyLeave(e.target.value)}
                    style={styles.input}
                  />
                </td>
              </tr>
            </tbody>
          </table>

          <div style={styles.rateBox}>
            <div>
              <h3>출석률</h3>
              <p style={styles.rate}>81.82%</p>
            </div>
          </div>

          <div style={styles.buttonArea}>
            <button style={styles.primaryButton} type="button" onClick={addAttend}>저장</button>
            <button style={styles.secondaryButton}>초기화</button>
          </div>
        </div>

        {/* 출석 목록 */}
        <div style={styles.rightCard}>
          <div style={styles.listHeader}>
            <h2 style={styles.cardTitle}>출석 목록 조회</h2>

            <div style={styles.searchBox}>
              <input
                type="text"
                placeholder="학생 이름 검색"
                style={styles.searchInput}
              />
              <button style={styles.primaryButton}>검색</button>
            </div>
          </div>

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>학생명</th>
                <th style={styles.th}>출석</th>
                <th style={styles.th}>지각</th>
                <th style={styles.th}>결석</th>
                <th style={styles.th}>조퇴</th>
                <th style={styles.th}>전체출결</th>
                <th style={styles.th}>출석률</th>
                <th style={styles.th}>관리</th>
              </tr>
            </thead>

            <tbody>
              {attends.map((attend)=>(
                <tr key={attend.id}>
                <td style={styles.td}>{attend.student_id}</td>
                <td style={styles.td}>{attend.student_name}</td>
                <td style={styles.td}>{attend.attend}</td>
                <td style={styles.td}>{attend.late}</td>
                <td style={styles.td}>{attend.absent}</td>
                <td style={styles.td}>{attend.early_leave}</td>
                <td style={styles.td}>{attend.total_count}</td>
                <td style={styles.td}>{attend.attendance_rate}</td>
                <td style={styles.td}>
                  <button style={styles.editButton}>수정</button>
                  <button style={styles.deleteButton}>삭제</button>
                </td>
              </tr>))}

              
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f5f7fb",
    minHeight: "100vh",
  },

  header: {
    marginBottom: "20px",
  },

  title: {
    fontSize: "32px",
    marginBottom: "10px",
  },

  description: {
    color: "#666",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  },

  content: {
    display: "flex",
    gap: "20px",
  },

  leftCard: {
    width: "35%",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  },

  rightCard: {
    width: "65%",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  },

  cardTitle: {
    marginBottom: "20px",
  },

  searchRow: {
    display: "flex",
    gap: "10px",
  },

  select: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },

  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: { 
    border: "1px solid #ddd",
    padding: "12px",
    background: "#f1f5f9",
  },

  td: {
    border: "1px solid #ddd",
    padding: "10px",
    textAlign: "center",
  },

  rateBox: {
    marginTop: "20px",
    background: "#e8f5e9",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
  },

  rate: {
    fontSize: "32px",
    color: "#16a34a",
    fontWeight: "bold",
  },

  buttonArea: {
    marginTop: "20px",
    display: "flex",
    gap: "10px",
  },

  primaryButton: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  secondaryButton: {
    background: "#e5e7eb",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  searchBox: {
    display: "flex",
    gap: "10px",
  },

  searchInput: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },

  listHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  editButton: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    marginRight: "5px",
    cursor: "pointer",
  },

  deleteButton: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default AttendancePage;