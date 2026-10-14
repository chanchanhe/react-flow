import { css } from "@emotion/css";
import { Handle, type HandleProps } from "@xyflow/react";

const Terminal = (props: HandleProps) => {
  return (
    <Handle
      className={css({
        width: 8,
        height: 8,
        background: "white",
        border: "1px solid black",
      })}
      {...props}
    />
  );
};

export default Terminal;
