import type { SVGProps } from "react";

export const Icons = {
  jax: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="currentColor"
      {...props}
    >
      <path d="M168,40H88A48,48,0,0,0,40,88v80a48,48,0,0,0,48,48h80a48,48,0,0,0,48-48V88A48,48,0,0,0,168,40Zm16,128a16,16,0,0,1-16,16H88a16,16,0,0,1-16-16V88a16,16,0,0,1,16-16h80a16,16,0,0,1,16,16ZM128,80a40,40,0,1,0,40,40A40,40,0,0,0,128,80Zm0,48a8,8,0,1,1,8-8A8,8,0,0,1,128,128Z" />
    </svg>
  ),
};
