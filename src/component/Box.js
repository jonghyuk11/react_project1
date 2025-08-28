import React from 'react'

const Box = (props) => {
    console.log(props)
  return (
    <div className='box'>
        <h2>{props.num}. 베스트 셀러</h2>
        <p>{props.subject}</p>
    </div>
  )
}

export default Box