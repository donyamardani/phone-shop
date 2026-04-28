import React, { useState } from 'react'

export default function UseFormFields(initialfields={}) {
  const [fields,setFields]=useState(initialfields)
  const handleChange=(e)=>{
   const {target}=e;
   setFields({...fields,[target.name]:target.value})
  }
  return [fields,handleChange,setFields]
}
