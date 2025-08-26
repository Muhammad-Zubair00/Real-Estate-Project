import React from 'react'

function ButtonComp({btnText="VIEW MORE" }) {
  return (
    <div>
        <button className='rounded-lg text-t-white bg-btnColor hover:bg-btn-HColor px-8 py-2'>{btnText}</button>
    </div>
  )
}

export default ButtonComp