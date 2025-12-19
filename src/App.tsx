import { useEffect, useState } from "react";
import "./App.css";
import arrowRight from "./icons/angle-double-right_3916765.png";
import arrowLeft from "./icons/angle-double-left_3916756.png";
import wifi from "./icons/wifi_1436985.png";
import heart from "./icons/heart.png";

type TypeTest = {
  id: number;
  question: string;
  answers: string[];
  key: string;
};
function App() {
  const [api, setApi] = useState<TypeTest | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [result, setResult] = useState(false);
  const [load, setload] = useState<boolean>(true);
  const [id, setID] = useState<number>(1);
  const [er, setError] = useState<string | unknown>(null);
  const [len, setLen] = useState<number>(0);
  const [time, setTime] = useState<number>(4);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  // get localStorage
  useEffect(() => {
    const savedID = Number(localStorage.getItem("id")) || 0;
    const savedTime = Number(localStorage.getItem("time")) || 4;
    setID(savedID);
    setTime(savedTime);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setload(false);
    }, 1400);
  });
  useEffect(() => {
    const putAPI = async () => {
      setload(true);
      try {
        const resp = await fetch(`http://localhost:3000/questions/${id}`);
        const data = await resp.json();
        setApi(data);
        setSelected(null);
        setResult(false);
      } catch (error) {
        setError(true);
        // setError(error);
        console.log(error);

        setload(false);
      }
    };
    putAPI();
  }, [id]);

  useEffect(() => {
    const fullAPI = async () => {
      try {
        const resp = await fetch("http://localhost:3000/questions");
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const datas = (await resp.json()) as any[];
        setLen(datas.length);
      } catch (error) {
        setError(error);
      }
    };
    fullAPI();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        const newTime = prev < 4 ? prev + 1 : prev;
        localStorage.setItem("time", newTime.toString());
        return newTime;
      });
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // setItem localStorage
  useEffect(() => {
    localStorage.setItem("id", id.toString());
    localStorage.setItem("time", time.toString());
  }, [id, time]);

  if (er) {
    return <img src={wifi} alt="" width={300} />;
  }
  const check = (ans: string) => {
    if (checked) return;
    setSelected(ans);
  };
  // id boyuncha gelyan btn
  const next = () => {
    if (!selected || !api) return;
    // subtract 1
    if (!checked) {
      setChecked(true);
      if (selected === api.key) {
        setScore((s) => s + 1);
      } else {
        setTime((x) => Math.max(x - 1, 0));
      }
      return;
    }
    setChecked(false);
    setSelected(null);
    if (id >= 5) {
      setFinished(true);
    } else {
      setID(p => p + 1);
    }
  };

  if (finished) {
    return (
      <div className="contBox">
        <div className="finishBox">
          <h1>Finish</h1>
          <h2 className="score">Score: {score}/5</h2>
        </div>
        <button>click</button>
      </div>
    );
  }

  if (load)
    return (
      <div className="boxLoading">
        <div className="spinner"></div>
      </div>
    );

  return (
    <>
      <div className="contapi">
        <div className="boxapi">
          <div className="time">
            <img className="icontime" src={heart} width={25} alt="" /> {time}
          </div>
          <div className="question">{api?.question}</div>
          <div className="boxanswer">
            {api?.answers.map((answ) => {
              let className = "answer";

              if (checked && answ === selected) {
                className += answ === api.key ? " correct" : " wrong";
              }
              return (
                <button
                  key={answ}
                  className={className}
                  onClick={() => check(answ)}
                >
                  {answ}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="boxbtn">
        <button
          className="add"
          disabled={api && id > 1 ? false : true}
          onClick={() => setID((id) => id - 1)}
        >
          <img src={arrowLeft} alt="" width={50} />
        </button>
        <button className="add" disabled={selected === null} onClick={next}>
          <img src={arrowRight} alt="" width={50} />
        </button>
      </div>
    </>
  );
}
export default App;

// import { useEffect, useState } from "react";

// type Question = {
//   id: number;
//   question: string;
//   answers: string[];
//   key: string;
// };

// export default function App() {
//   const [api, setApi] = useState<Question | null>(null);
//   const [id, setID] = useState(1);
//   const [selected, setSelected] = useState<string | null>(null);
//   const [result, setResult] = useState(false);
//   const [score, setScore] = useState(0);
//   const [time, setTime] = useState(4);
//   const [finished, setFinished] = useState(false);

//   // fetch question
//   useEffect(() => {
//     fetch(`http://localhost:3000/questions/${id}`)
//       .then((r) => r.json())
//       .then(setApi);
//   }, [id]);

//   // answer click
//   const handleAnswer = (ans: string) => {
//     if (selected) return;
//     setSelected(ans);

//     if (ans === api?.key) {
//       setScore((s) => s + 1);
//     }
//   };

//   // next button
//   const next = () => {
//     if (!selected) return;

//     setResult(true);

//     // wrong → time -1
//     if (selected !== api?.key) {
//       setTime((t) => Math.max(t - 1, 0));
//     }

//     // FINISH
//     if (id >= 5) {
//       setFinished(true);
//       return;
//     }

//     setTimeout(() => {
//       setID((prev) => prev + 1);
//       setSelected(null);
//       setResult(false);
//     }, 800);
//   };

//   // RESULT PAGE
//   if (finished) {
//     return (
//       <div className="result">
//         <h1>🎉 Test gutardy</h1>
//         <h2>Score: {score} / 5</h2>
//         <button onClick={() => window.location.reload()}>Restart</button>
//       </div>
//     );
//   }

//   if (!api) return <h2>Loading...</h2>;

//   return (
//     <div className="box">
//       <div className="top">❤️ {time}</div>

//       <h2>{api.question}</h2>

//       <div className="answers">
//         {api.answers.map((ans) => {
//           let className = "answer";

//           if (selected) {
//             if (ans === api.key) className += " correct";
//             else if (ans === selected) className += " wrong";
//           }

//           return (
//             <button
//               key={ans}
//               className={className}
//               onClick={() => handleAnswer(ans)}
//             >
//               {ans}
//             </button>
//           );
//         })}
//       </div>

//       <button className="next" onClick={next}>
//         Next
//       </button>
//     </div>
//   );
// }
