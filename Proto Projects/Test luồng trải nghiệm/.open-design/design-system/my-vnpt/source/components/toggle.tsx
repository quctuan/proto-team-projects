// Source: docsite/source/live-contexts/4-3490.json (node 4:3490)
type ToggleProps = {
  className?: string;
  active?: boolean;
  type?: "Default";
};

function Toggle({ className, active = false, type = "Default" }: ToggleProps) {
  return (
    <div className={className || "h-[32px] overflow-clip relative rounded-[16px] w-[52px]"} data-node-id="4:3490">
      <div className="absolute bg-[var(--bg-neutral-medium,#ededed)] inset-0 rounded-[16px]" data-node-id="4:3491" data-name="Track" />
      <div className="absolute bg-gradient-to-b border border-[#ffffffcc] border-solid from-[48.148%] from-white inset-[6.45%_43.14%_6.45%_3.92%] rounded-[16px] shadow-[0px_1px_2px_0px_#0a0d1212] to-[#f0f0f0] to-[92.593%]" data-node-id="4:3492" data-name="Knob" />
    </div>
  );
}

// Source: docsite/source/live-contexts/4-3489.json (node 4:3489)
type ToggleProps = {
  className?: string;
  type?: boolean;
};

export default function Toggle({ className, type = false }: ToggleProps) {
  const isType = type;
  return (
    <div className={className || "h-[32px] overflow-clip relative rounded-[16px] w-[52px]"} id={isType ? "node-4_3493" : "node-4_3490"}>
      <div className={`absolute inset-0 ${isType ? String.raw`bg-[var(--bg-brand-strong,#3079ff)] rounded-[var(--radius-full,999px)]` : String.raw`bg-[var(--bg-neutral-medium,#ededed)] rounded-[16px]`}`} id={isType ? "node-4_3494" : "node-4_3491"} data-name="Track" />
      <div className={`absolute bg-gradient-to-b border border-[rgba(255,255,255,0.8)] border-solid from-[48.148%] from-white rounded-[16px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.07)] to-[#f0f0f0] to-[92.593%] ${isType ? "inset-[6.45%_3.92%_6.45%_43.14%]" : "inset-[6.45%_43.14%_6.45%_3.92%]"}`} id={isType ? "node-4_3495" : "node-4_3492"} data-name="Knob" />
    </div>
  );
}

// Source: docsite/source/live-contexts/4-3493.json (node 4:3493)
type ToggleProps = {
  className?: string;
  active?: boolean;
  type?: "Default";
};

function Toggle({ className, active = false, type = "Default" }: ToggleProps) {
  const isDefaultAndActive = type === "Default" && active;
  return (
    <div className={className || "h-[32px] overflow-clip relative rounded-[16px] w-[52px]"} id={isDefaultAndActive ? "node-4_3493" : "node-4_3490"}>
      <div className={`absolute inset-0 ${isDefaultAndActive ? String.raw`bg-[var(--bg-brand-strong,#3079ff)] rounded-[var(--radius-full,999px)]` : String.raw`bg-[var(--bg-neutral-medium,#ededed)] rounded-[16px]`}`} id={isDefaultAndActive ? "node-4_3494" : "node-4_3491"} data-name="Track" />
      <div className={`absolute bg-gradient-to-b border border-[#ffffffcc] border-solid from-[48.148%] from-white rounded-[16px] shadow-[0px_1px_2px_0px_#0a0d1212] to-[#f0f0f0] to-[92.593%] ${isDefaultAndActive ? "inset-[6.45%_3.92%_6.45%_43.14%]" : "inset-[6.45%_43.14%_6.45%_3.92%]"}`} id={isDefaultAndActive ? "node-4_3495" : "node-4_3492"} data-name="Knob" />
    </div>
  );
}

// Source: docsite/source/live-contexts/18734-1163.json (node 18734:1163)
type ToggleProps = {
  className?: string;
  active?: boolean;
  type?: "Default" | "Loading";
};

function Toggle({ className, active = false, type = "Default" }: ToggleProps) {
  const isLoadingAndFalse = type === "Loading" && !active;
  return (
    <div className={className || "h-[32px] overflow-clip relative rounded-[16px] w-[52px]"} id={isLoadingAndFalse ? "node-18734_1163" : "node-4_3490"}>
      <div className={`${String.raw`absolute bg-[var(--bg-neutral-medium,#ededed)] inset-0 rounded-[16px] `}${isLoadingAndFalse ? "opacity-80" : ""}`} id={isLoadingAndFalse ? "node-18734_1164" : "node-4_3491"} data-name="Track" />
      <div className={`absolute bg-gradient-to-b border border-[#ffffffcc] border-solid from-[48.148%] rounded-[16px] shadow-[0px_1px_2px_0px_#0a0d1212] to-[92.593%] ${isLoadingAndFalse ? "-translate-y-1/2 from-[#ffffff99] h-[27.871px] left-[3.92%] right-[43.14%] to-[#f0f0f099] top-[calc(50%-0.06px)]" : "from-white inset-[6.45%_43.14%_6.45%_3.92%] to-[#f0f0f0]"}`} id={isLoadingAndFalse ? "node-18734_1165" : "node-4_3492"} data-name="Knob" />
    </div>
  );
}
