import { clsx } from "clsx"
import { styled } from "styled-components"

interface ActionBarProps {
    className?: string;
}

export const ActionBar = styled( ({className}: ActionBarProps) => {

    return (
        <div className = {clsx(className, "action-bar")}>
            <div className="search-input"/>
            <div className="buttons-wrapper"/>
        </div>
    )
})`

    &.action-bar {
        display: flex;
        width: 100%;
        justify-content: space-around;
        align-items: center;
        padding: 80px 30px;
        border-radius: 5px;
    }

`