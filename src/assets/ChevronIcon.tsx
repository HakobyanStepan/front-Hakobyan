import type { FC, SVGAttributes } from "react";

type Props = SVGAttributes<SVGElement>;

export const IconChevron: FC<Props> = ({ ...props }) => {

    return <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
<path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
</svg>



}