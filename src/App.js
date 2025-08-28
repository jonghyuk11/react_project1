import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  let counter = 0;
  //const [변수명, set변수명] = useState(초기값);
  const [counter2, setCounter2] = useState(0); //스크립트에서 배운 배열에서 줄여서 가져오기를 사용함
  const increase = () => {
    counter = counter + 1;
    setCounter2(counter2 + 1);
    console.log("일반 변수 : " + counter)
    console.log("state변수 : " + counter2)
  }
  
  return (
    <>
      <div className="container">
        <p className='my-5'>일반 변수 : {counter}</p>
        <p>state변수 : {counter2}</p>
        <button className='btn btn-primary' onClick={increase}>전송</button>
      </div>
    </>
  );
}

export default App;