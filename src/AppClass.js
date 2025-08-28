import React, { Component } from 'react'
import BoxClass from './component/BoxClass';

//rcc + tab
export default class AppClass extends Component {
    // constructor : 생성자 - 컴포넌트가 실행되자마자 호출되는 함수
    // AppClass라는 class를 생성할 때 쓰이는 것이다.
    constructor(props){
        //자바스크립트에 super는 부모클래스 생성자의 참조한다.
        //생성자에서 super를 호출하기 전에는 this를 사용할 수 없음
        super(props);
        // 생성할 때 state도 생성해 줘야 한다.
        // this.state라고 하고 {}객체를 만든 후 객체 안에 state를 여러 개 만들 수 있다.
        this.state = {
            counter2 : 0,
            num : 1,
            value : 0
        }
        console.log("constructor")
    }

    // 함수를 만들 때 const를 붙이지 않는다.
    // this.setState()함수는 자동으로 제공해 주는 함수이므로 그냥 가져다 쓰면 된다.
    increase = () => {
        this.setState({
            counter2: this.state.counter2 + 1,
            value: this.state.value + 1
        })
        console.log("increase function", this.state)
    }

    componentDidMount(){
        console.log("componentDidMount")
    }

    componentDidUpdate() {
        console.log("componentDidUpdate", this.state)
    }
    
  render() {
    console.log("render")
    return (
      <>
      <div className="container">
        <p>state변수 : {this.state.counter2}</p>
        <button className='btn btn-primary' onClick={this.increase}>전송</button>
        {this.state.counter2 < 3 && <BoxClass num={this.state.value} /> }
      </div>
     </>
    )
  }
}
