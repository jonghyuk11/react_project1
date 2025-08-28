import logo from './logo.svg';
import './App.css';
import Box from './component/Box';

function App() {
  return (
    <div className="App">
      <Box subject="리엑트 모던웹개발" num={1} />
      <Box subject="스프링부트3" num={2}/>
      <Box subject="노드프로그래밍" num={3}/>
      <Box subject="스프링 프레임워크" num={4}/>
    </div>
  );
}

export default App;

// 숫자는 {}안에 넣어서
// 객체는 {}안에  {이름: 값, 이름 : 값}
// person = {{name: 'Lin Lanying', imageId: '1bx5QH6'}}
