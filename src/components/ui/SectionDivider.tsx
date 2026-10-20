import React from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export interface SectionDividerProps {
  /**
   * Visual shape variant:
   * - 'chevron': 3 stacked V-shaped bands (default per spec)
   * - 'wave': 3 stacked organic flowing waves
   */
  variant?: 'chevron' | 'wave'

  /**
   * Flip the divider vertically.
   * Useful when transitioning from a light section into a dark/navy section below.
   * Default: false (transitions from navy above to light below).
   */
  flip?: boolean

  /**
   * Base color for the solid layer and tints.
   * Defaults to '#11143C' (the deep navy from the bottom of Trust & Services sections).
   * Can also accept CSS variables like 'var(--brand-navy)'.
   */
  color?: string

  /**
   * Optional background color beneath the divider SVG.
   * Defaults to 'transparent'.
   */
  bgColor?: string

  /**
   * Responsive height or fixed height string/number.
   * If omitted, defaults to a responsive height:
   * 80px on mobile, 110px on small screens, 135px on tablets, and 160px on desktop.
   */
  height?: number | string

  /**
   * Opacities for the 3 stacked layers [outer/deepest, middle, solid/innermost].
   * Creates tints of the base color without introducing new hues.
   * Defaults to [0.15, 0.40, 1.0].
   */
  layerOpacities?: [number, number, number]

  /**
   * Prevent sub-pixel hairline gaps between adjacent sections.
   * Uses the -mt-px (or -mb-px when flipped) overlap technique.
   * Default: true.
   */
  preventGaps?: boolean

  /**
   * Additional CSS classes to apply to the container.
   */
  className?: string

  /**
   * Additional inline styles for the container.
   */
  style?: React.CSSProperties
}

/**
 * Reusable layered SVG section divider component.
 *
 * Designed to bridge dark/navy sections into light/white sections (or vice-versa when flipped)
 * using 3 stacked translucent bands of the same brand color.
 */
export const SectionDivider: React.FC<SectionDividerProps> = ({
  variant = 'chevron',
  flip = false,
  color = '#11143C',
  bgColor = 'transparent',
  height,
  layerOpacities = [0.15, 0.4, 1.0],
  preventGaps = true,
  className,
  style,
}) => {
  const [opac1, opac2, opac3] = layerOpacities

  // Default responsive heights: ~80px on mobile -> 160px on desktop
  const responsiveHeightClass = height
    ? ''
    : 'h-[75px] sm:h-[105px] md:h-[135px] lg:h-[160px]'

  const heightStyle: React.CSSProperties = height
    ? { height: typeof height === 'number' ? `${height}px` : height }
    : {}

  return (
    <div
      aria-hidden="true"
      role="presentation"
      className={twMerge(
        clsx(
          'relative w-full overflow-hidden leading-none pointer-events-none select-none z-10',
          responsiveHeightClass,
          preventGaps && (flip ? '-mb-px' : '-mt-px'),
          flip && 'rotate-180',
          className
        )
      )}
      style={{
        backgroundColor: bgColor,
        ...heightStyle,
        ...style,
      }}
    >
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
      >
        {variant === 'chevron' ? (
          <>
            {/* Layer 1 (Outer / Deepest V) - Soft tint (default 15% opacity) */}
            <path
              d="M 0,0 L 0,32 L 720,160 L 1440,32 L 1440,0 Z"
              fill={color}
              fillOpacity={opac1}
            />

            {/* Layer 2 (Middle V) - Medium tint (default 40% opacity) */}
            <path
              d="M 0,0 L 0,16 L 720,108 L 1440,16 L 1440,0 Z"
              fill={color}
              fillOpacity={opac2}
            />

            {/* Layer 3 (Inner / Solid V) - Solid navy (100% opacity) */}
            <path
              d="M 0,0 L 720,56 L 1440,0 Z"
              fill={color}
              fillOpacity={opac3}
            />
          </>
        ) : (
          <>
            {/* Wave Variant: Layer 1 (Outer / Deepest wave) - Soft tint */}
            <path
              d="M 0,0 L 0,55 C 320,135 680,165 1040,120 C 1200,100 1340,105 1440,120 L 1440,0 Z"
              fill={color}
              fillOpacity={opac1}
            />

            {/* Wave Variant: Layer 2 (Middle wave) - Medium tint */}
            <path
              d="M 0,0 L 0,38 C 320,95 680,118 1040,85 C 1200,70 1340,75 1440,85 L 1440,0 Z"
              fill={color}
              fillOpacity={opac2}
            />

            {/* Wave Variant: Layer 3 (Inner wave) - Solid navy */}
            <path
              d="M 0,0 L 0,20 C 320,55 680,70 1040,50 C 1200,40 1340,42 1440,50 L 1440,0 Z"
              fill={color}
              fillOpacity={opac3}
            />
          </>
        )}
      </svg>
    </div>
  )
}

export default SectionDivider
