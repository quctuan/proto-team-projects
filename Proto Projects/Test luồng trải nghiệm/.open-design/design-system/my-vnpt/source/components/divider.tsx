// Source: docsite/source/live-contexts/4-3817.json (node 4:3817)
type DividerProps = {
  className?: string;
  type?: "Line" | "Content divider";
};

export default function Divider({ className, type = "Line" }: DividerProps) {
  const isContentDivider = type === "Content divider";
  return (
    <div className={className || `relative w-[343px] ${isContentDivider ? "content-stretch flex gap-[var(--spacing-md,8px)] items-center" : "h-0"}`} id={isContentDivider ? "node-12779_248" : "node-4_3818"}>
      {type === "Line" && (
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgTypeLine} />
        </div>
      )}
      {isContentDivider && (
        <>
          <div className="flex-[1_0_0] h-0 min-w-px relative" data-node-id="12779:249" data-name="Divider">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgDivider} />
            </div>
          </div>
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] text-center whitespace-nowrap" data-node-id="12779:250">
            Hoặc
          </p>
          <div className="flex-[1_0_0] h-0 min-w-px relative" data-node-id="12779:251" data-name="Divider">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgDivider} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
