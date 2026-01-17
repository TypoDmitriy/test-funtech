import React, {CSSProperties} from 'react';

type VariantType =
  | "link-accent-inter"
  | "button-accent-inter"
  | "button-accent-poppins"
  | "title-poppins"
  | "subtext-inter"
  | "subtext-accent-inter"
  | "subtitle-public-sans"
  | "subtitle-accent-public-sans"
  | "subtitle-accent-inter"
  | "subtitle-poppins"
  | "card-time"
  | "card-title"
  | "card-subtitle"
  | "card-number"
  | "card-button"
  | "title-accent-poppins"
  | "subtitle-accent-poppins"
  | "button-poppins"
  | "title-logo"
  | "link-inter"
  | "label-accent"
  | "label-accent-inter";

type ComponentType = "h6" | "h5" | "h4" | "h3" | "h2" | "h1" | "p" | "span" | "div"

interface TextElementProps {
  children: React.ReactNode,
  variant: VariantType,
  style?: CSSProperties,
  className?: string
  component?: ComponentType
}

export const TextElement: React.FC<TextElementProps> = ({
                                                          children,
                                                          variant,
                                                          style,
                                                          className,
                                                          component = "p"
                                                        }) => {

  const combinedClassName = `${variant} ${className || ''}`.trim();

  switch (component) {
    case 'h1':
    case 'h2':
    case 'h3':
    case 'h4':
    case 'h5':
    case 'h6':
      const HeadingTag = component;
      return (
        <HeadingTag style={style} className={combinedClassName}>
          {children}
        </HeadingTag>
      );
    case 'p':
    case 'span':
    case 'div':
    default:
      const Tag = component;
      return (
        <Tag style={{margin: 0, ...style}} className={combinedClassName}>
          {children}
        </Tag>
      );
  }
};

