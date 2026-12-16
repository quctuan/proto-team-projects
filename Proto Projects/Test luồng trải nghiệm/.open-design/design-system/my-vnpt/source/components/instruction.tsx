// Source: docsite/source/live-contexts/4-3837.json (node 4:3837)
type InstructionProps = {
  className?: string;
  destructiveInstruction?: string;
  postiveInstruction?: string;
  type?: "Positive" | "Negative";
};

export default function Instruction({ className, destructiveInstruction = "Destructive instruction text", postiveInstruction = "Positive instruction text", type = "Positive" }: InstructionProps) {
  const isNegative = type === "Negative";
  const isPositive = type === "Positive";
  return (
    <div className={className || "content-stretch flex gap-[var(--spacing-inset-16x,16px)] items-center px-[var(--spacing-inset-none,0px)] py-[var(--spacing-inset-4x,4px)] relative w-[343px]"} id={isNegative ? "node-4_3841" : "node-4_3838"}>
      {isPositive && (
        <>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:21190" data-name="Check-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I21:21190;9323:37976" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center leading-[0] min-w-px relative text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)]" data-node-id="4:3840">
            <p className="leading-[var(--font-line-height-sm,20px)]">{postiveInstruction}</p>
          </div>
        </>
      )}
      {isNegative && (
        <>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:21204" data-name="Xmark-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I21:21204;9323:39705" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
            </div>
          </div>
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center leading-[0] min-w-px relative text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)]" data-node-id="4:3843">
            <p className="leading-[var(--font-line-height-sm,20px)]">{destructiveInstruction}</p>
          </div>
        </>
      )}
    </div>
  );
}
