import { BRAND_NAME } from "@/config";

export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <div className="flex items-center justify-center font-headline font-bold text-2xl tracking-tighter text-foreground">
    {BRAND_NAME}
  </div>
);
