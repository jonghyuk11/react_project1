import logo from './logo.svg';
import './App.css';

function App() {

  //변수 선언
  const number = 1;
  
  //함수 만들기(화살표 함수)
  const double = (number) => {
    return number * 2;
  }

  //일반 함수
  const double2 = function(number){
    return number * 3;
  }

  // 함수를 만들고 호출해보자 (PrintHello)
  const printHello = ()=>{
    console.log('Hello')
  }
  
  return (
    <>
      <div className="App">
        리엑트 Coder : {double(number)}<br></br>
        리엑트 Coder : {double2(number)}
        <button onClick={printHello}>전송</button>
      </div>
    </>
  );
}

export default App;