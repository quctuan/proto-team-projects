// Source: docsite/source/live-contexts/8097-6510.json (node 8097:6510)
type DotProps = {
  className?: string;
  state?: boolean;
};

export default function Dot({ className, state = true }: DotProps) {
  const isState = state;
  return <div className={className || `overflow-clip relative rounded-[12px] size-[6px] ${isState ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : String.raw`bg-[var(--bg-neutral-disabled,#e0e0e0)]`}`} id={isState ? "node-8097_6508" : "node-8097_6509"} />;
}

// Source: docsite/source/live-contexts/12230-22579.json (node 12230:22579)
type SliderProps = {
  className?: string;
  state?: "01" | "02";
};

export default function Slider({ className, state = "01" }: SliderProps) {
  const is02 = state === "02";
  return (
    <div className={className || "bg-[var(--bg-neutral-strong,#e0e0e0)] content-stretch flex flex-col h-[5px] items-start overflow-clip relative rounded-[var(--radius-pill-circle,64px)] w-[36px]"} id={is02 ? "node-12230_22580" : "node-11766_12980"}>
      <div className={`${String.raw`absolute bg-[var(--bg-brand-strong,#3079ff)] h-[5px] rounded-[var(--radius-pill-circle,64px)] top-0 w-[18px] `}${is02 ? "right-0" : "left-0"}`} id={is02 ? "node-12230_22581" : "node-11766_12978"} />
    </div>
  );
}

// Source: docsite/source/live-contexts/19065-9370.json (node 19065:9370)
type DotProps = {
  className?: string;
  state?: boolean;
};

function Dot({ className, state = true }: DotProps) {
  return <div className={className || "bg-[var(--bg-brand-strong,#3079ff)] overflow-clip relative rounded-[12px] size-[6px]"} data-node-id="8097:6508" />;
}
type SliderWithoutGlassProps = {
  className?: string;
  type?: "Default";
};

function SliderWithoutGlass({ className, type = "Default" }: SliderWithoutGlassProps) {
  return (
    <div className={className || "backdrop-blur-[8px] bg-[var(--transparent-white-white-60,#ffffff99)] border border-[var(--transparent-white-white-40,#ffffff66)] border-solid content-stretch flex items-center justify-center p-[var(--spacing-8x,8px)] relative rounded-[1000px]"} data-node-id="19065:9370">
      <div className="content-stretch flex gap-[var(--spacing-4x,4px)] items-start relative shrink-0" data-node-id="19065:9371" data-name="_Dot variables">
        <Dot className="bg-[var(--bg-brand-strong,#3079ff)] relative rounded-[12px] shrink-0 size-[6px]" />
        <div className="bg-[var(--bg-neutral-white,white)] relative rounded-[12px] shrink-0 size-[6px]" data-node-id="I19065:9371;8097:6522" data-name="_Dot" />
        <div className="bg-[var(--bg-neutral-white,white)] relative rounded-[12px] shrink-0 size-[6px]" data-node-id="I19065:9371;8097:6523" data-name="Component 2" />
        <div className="bg-[var(--bg-neutral-white,white)] relative rounded-[12px] shrink-0 size-[6px]" data-node-id="I19065:9371;8097:6529" data-name="Component 3" />
      </div>
    </div>
  );
}

// Source: docsite/source/live-contexts/8097-6515.json (node 8097:6515)
type DotProps = {
  className?: string;
  state?: boolean;
};

function Dot({ className, state = true }: DotProps) {
  const isState = state;
  return <div className={className || `overflow-clip relative rounded-[12px] size-[6px] ${isState ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : String.raw`bg-[var(--bg-neutral-disabled,#e0e0e0)]`}`} id={isState ? "node-8097_6508" : "node-8097_6509"} />;
}

type DotVariablesProps = {
  className?: string;
  pageAmount?: "2" | "3" | "4" | "5";
};

export default function DotVariables({ className, pageAmount = "2" }: DotVariablesProps) {
  const is5 = pageAmount === "5";
  return (
    <div className={className || "content-stretch flex gap-[var(--spacing-4x,4px)] items-start relative"} id={is5 ? "node-8097_6524" : pageAmount === "4" ? "node-8097_6520" : pageAmount === "3" ? "node-8097_6516" : "node-8097_6514"}>
      <Dot className="bg-[var(--bg-brand-strong,#3079ff)] relative rounded-[12px] shrink-0 size-[6px]" />
      <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />
      {["3", "4", "5"].includes(pageAmount) && <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />}
      {["4", "5"].includes(pageAmount) && <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />}
      {is5 && <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />}
    </div>
  );
}
