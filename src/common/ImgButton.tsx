import React, {CSSProperties} from 'react';


const styleBtn: CSSProperties = {
  border: "none",
  padding: 0,
  userSelect: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  background: "none",
  borderRadius: 0
}

export const ImgButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
                                                                                     children,
                                                                                     style,
                                                                                     className,
                                                                                     ...restProps
                                                                                   }) => {

  const styleBox: CSSProperties = {
    borderRadius: style?.borderRadius ? style.borderRadius : "none",
    background: style?.background,
  }

  const styleButton: CSSProperties = {...styleBtn, ...style, cursor: "pointer"}
  return (
    <div style={styleBox}>
      <button
        style={styleButton}
        className={className}
        type="button"
        {...restProps}
      >
        {children}
      </button>
    </div>
  );
};

