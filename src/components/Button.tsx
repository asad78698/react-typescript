type Props  = {

    type?: "button" | "submit" | "reset";
    btn_text: string
    onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined
}

const Button: React.FC<Props> = ({
    type,
    btn_text,
    onClick

}) => {
    return (
        <button
           onClick={onClick}
            type={type}
            className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
            {btn_text}
        </button>
    )
}

export default Button