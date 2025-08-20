import React from 'react'

type InputProps = React.ComponentProps<"input"> & {
   label: string
   setAction: React.Dispatch<React.SetStateAction<string>>
} 

const Input = ({label, setAction, ...props}: InputProps) => {

   const handleSubmit:React.ChangeEventHandler<HTMLInputElement>  = (e) => {
      setAction(e.currentTarget.value)
   }

  return (
    <label id={label}>
      {label}
      <input name={label} onChange={handleSubmit} type="text" {...props}/>
    </label>
  )
}

export default Input