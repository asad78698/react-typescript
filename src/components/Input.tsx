import React from "react"


type Props = {
    name: string,
    value: string 
    type? : string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const Input : React.FC<Props> = ({
    name,
    value,
    type,
    onChange
}) => {
    return (
        <div><input

            id="name"
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            required
            autoComplete="name"
            className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base  outline-1 -outline-offset-1 outline-black/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
        /></div>
    )
}

export default Input