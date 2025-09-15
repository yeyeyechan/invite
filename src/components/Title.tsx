import type { JSX, ReactNode } from "react";

type TitleProp = {
  as: keyof JSX.IntrinsicElements;
  children: ReactNode;
};
const Title = ({ as: Tag = "h1", children }: TitleProp) => {
  return <Tag>{children}</Tag>;
};

export default Title;
