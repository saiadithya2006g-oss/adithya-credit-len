
// lucide-react.d.ts
declare module 'lucide-react' {
    import { SVGProps } from 'react';
  
    export type Icon = (props: SVGProps<SVGSVGElement> & {
      size?: number | string;
      color?: string;
      strokeWidth?: number | string;
      absoluteStrokeWidth?: boolean;
    }) => JSX.Element;
  
    export const User: Icon;
    export const CheckBadge: Icon;
    // Add other icons here as you use them
  }
  
