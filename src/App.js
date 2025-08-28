import logo from './logo.svg';
import './App.css';
import { useState, useEffect } from 'react';

function App() {
  let counter = 0;
  //const [변수명, set변수명] = useState(초기값);
  const [counter2, setCounter2] = useState(0); //스크립트에서 배운 배열에서 줄여서 가져오기를 사용함
  const [value, setValue] = useState(0);
  const increase = () => {
    counter = counter + 1;
    setCounter2(counter2 + 1);
    setValue(value + 2)
    console.log("일반 변수 : " + counter)
    console.log("state변수 : " + counter2)
  }

  // useEffect(콜백함수, 배열)
  // useEffect(()=>{},[])
  // 뒤에 붙은 []를 dependency array (의존성 배열) 이라고 한다.
  // 배열 안에 의존성 값(state, props 등)을 넣으면, 그 값이 바뀔 때마다 useEffect가 다시 실행한다.
  // 빈 배열을 주면, 처음 컴포넌트가 마운트될 때 단 한 번만 실행

  useEffect(() => {
    console.log("useEffect여기에 있음")
  }, [])

  useEffect(() => {
    console.log("useEffect두번 여기에 있음", counter2, value)
  }, [counter2, value])

  // useEffect(() => {
  //   console.log("useEffect value", value)
  // }, [value])
  
  return (
    <>
    {console.log("render")}
      <div className="container">
        <p className='my-5'>일반 변수 : {counter}</p>
        <p>state변수 : {counter2}</p>
        <button className='btn btn-primary' onClick={increase}>전송</button>
      </div>
    </>
  );
}

export default App;