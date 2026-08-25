import type { ReactNode } from "react";

// Remember that children is a react thing that allows for parent to pass components to children
// the big thing that children lets us do is put things in the Alert component like <Alert> thing </Alert> 
interface Props{
    children: ReactNode
}

function Alert ({children}: Props) {
    return(
        <div className="flex items-center bg-blue-500 text-white text-sm font-bold px-4 py-3" role="alert">
            {children}
        </div>
    )
}

export default Alert;