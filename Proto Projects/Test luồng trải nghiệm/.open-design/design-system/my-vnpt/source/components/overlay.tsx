// Source: docsite/source/live-contexts/12489-16700.json (node 12489:16700)
type OverlayProps = {
  className?: string;
  type?: "Default" | "Blur";
};

export default function Overlay({ className, type = "Default" }: OverlayProps) {
  const isBlur = type === "Blur";
  return (
    <div className={className || "h-[812px] relative w-[375px]"} id={isBlur ? "node-12489_16699" : "node-19_6245"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isBlur ? imgTypeBlur : imgTypeDefault} />
    </div>
  );
}
