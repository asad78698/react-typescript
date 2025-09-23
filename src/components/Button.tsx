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
            className="p-2 bg-blue-500 text-white flex justify-center items-center rounded cursor-pointer"
        >
            {btn_text}
        </button>
    )
}

export default Button