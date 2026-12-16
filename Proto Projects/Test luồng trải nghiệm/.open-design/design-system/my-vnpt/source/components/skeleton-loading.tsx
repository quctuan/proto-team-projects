// Source: docsite/source/live-contexts/10439-5132.json (node 10439:5132)
type SkeletonLoadingProps = {
  className?: string;
  size?: "32px" | "16px" | "20px" | "24px";
};

export default function SkeletonLoading({ className, size = "16px" }: SkeletonLoadingProps) {
  const is20Px = size === "20px";
  const is24Px = size === "24px";
  const is32Px = size === "32px";
  return (
    <div className={className || `bg-[#e6e6e6] opacity-50 overflow-clip relative rounded-[var(--radius-6x,6px)] w-[100px] ${is32Px ? "h-[32px]" : is24Px ? "h-[24px]" : is20Px ? "h-[20px]" : "h-[16px]"}`} id={is32Px ? "node-10439_5131" : is24Px ? "node-10439_5130" : is20Px ? "node-10439_5129" : "node-10439_5128"}>
      <div className="absolute inset-[0_8.01%_0_6.64%] opacity-50" id={is32Px ? "node-10439_5123" : is24Px ? "node-10439_5127" : is20Px ? "node-10439_5125" : "node-10439_5121"} style={is32Px ? { backgroundImage: "linear-gradient(103.64591405050942deg, rgba(222, 222, 222, 0.5) 26.609%, rgb(162, 162, 162) 51.162%, rgba(222, 222, 222, 0.5) 75.791%)" } : is24Px ? { backgroundImage: "linear-gradient(107.93668963171353deg, rgba(222, 222, 222, 0.5) 26.609%, rgb(162, 162, 162) 51.162%, rgba(222, 222, 222, 0.5) 75.791%)" } : is20Px ? { backgroundImage: "linear-gradient(111.22807203486306deg, rgba(222, 222, 222, 0.5) 26.609%, rgb(162, 162, 162) 51.162%, rgba(222, 222, 222, 0.5) 75.791%)" } : { backgroundImage: "linear-gradient(115.89878740319065deg, rgba(222, 222, 222, 0.5) 26.609%, rgb(162, 162, 162) 51.162%, rgba(222, 222, 222, 0.5) 75.791%)" }} />
    </div>
  );
}
