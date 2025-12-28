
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
    export const CheckCircle: Icon;
    export const Home: Icon;
    export const Settings: Icon;
    export const LogOut: Icon;
    export const Wallet: Icon;
    export const BarChart2: Icon;
    export const LifeBuoy: Icon;
    export const Landmark: Icon;
    export const ShieldCheck: Icon;
    export const PiggyBank: Icon;
    // Add other icons here as you use them
  }
  
