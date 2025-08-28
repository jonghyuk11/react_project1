import React, { Component } from 'react'

export default class BoxClass extends Component {
  componentWillUnmount(){
    console.log("componentWillUnmount : 사라진다!!")
  }
  render() {
    return (
      <div>Box : {this.props.num}</div>
    )
  }
}
