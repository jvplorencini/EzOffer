import { useRef, type CSSProperties, type ReactNode } from 'react';
import MovingBackground, { type MovingBackgroundProps } from './MovingBackground';

export type StarfieldSectionProps = {
  minHeight?: number | string; // e.g. 420 ou '100dvh'
  aspectRatio?: number | string; // e.g. '16/9' (usa CSS aspect-ratio)
  className?: string;
  style?: CSSProperties;
  bgProps?: Partial<MovingBackgroundProps>;
  children?: ReactNode;
};

export default function StarfieldSection({
  minHeight,
  aspectRatio,
  className,
  style,
  bgProps,
  children
}: StarfieldSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const containerStyle: CSSProperties = {
    // minHeight impede colapso vertical; se aspectRatio for usado, o navegador calcula a altura
    ...(minHeight !== undefined ? { minHeight: typeof minHeight === 'number' ? `${minHeight}px` : minHeight } : {}),
    ...(aspectRatio !== undefined ? { aspectRatio: aspectRatio as any } : {}),
    ...style
  };

  return (
    <div ref={containerRef} className={`starfield-container${className ? ` ${className}` : ''}`} style={containerStyle}>
      <MovingBackground parentRef={containerRef} zIndex={0} {...bgProps} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}
