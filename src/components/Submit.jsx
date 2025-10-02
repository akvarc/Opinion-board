import React from 'react'



const Submit = ({pending}) => {

    
  return (
     <p className="actions">
          <button type="submit"  disabled={pending}>{ pending ? 'Submitting....' : 'Submit'}</button>
        </p>
  )
}

export default Submit