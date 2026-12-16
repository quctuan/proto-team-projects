// Source: docsite/source/live-contexts/16567-25805.json (node 16567:25805)
type CellItemProps = {
  className?: string;
  content?: string;
  icon?: React.ReactNode | null;
  infoContent?: string;
  rightIcon?: boolean;
  type?: "01" | "02";
};

export default function CellItem({ className, content = "Content here", icon = null, infoContent = "Information", rightIcon = true, type = "01" }: CellItemProps) {
  const is01 = type === "01";
  const is02 = type === "02";
  return (
    <div className={className || `${String.raw`content-stretch flex px-[var(--spacing-inset-none,0px)] py-[var(--spacing-inset-8x,8px)] relative w-[343px] `}${is02 ? "flex-col gap-[var(--spacing-4x,4px)] items-start justify-center" : String.raw`gap-[var(--spacing-inline-24x,24px)] items-center`}`} id={is02 ? "node-16567_25806" : "node-4_3426"}>
      {is01 && (
        <>
          <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)]" data-node-id="4:3427">
            {infoContent}
          </p>
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-w-px relative" data-node-id="4:3428" data-name="Right">
            <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px overflow-hidden relative text-[14px] text-[color:var(--content-neutral-strong,#34404b)] text-ellipsis text-right" data-node-id="4:3429">
              {content}
            </p>
            {rightIcon &&
              (icon || (
                <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:21114" data-name="Copy">
                  <div className="absolute inset-[8.33%]" data-node-id="I21:21114;1565:12262" data-name="Live area">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
                  </div>
                </div>
              ))}
          </div>
        </>
      )}
      {is02 && (
        <>
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-full" data-node-id="16567:25807">
            {infoContent}
          </p>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="16567:25808" data-name="Right">
            <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px overflow-hidden relative text-[14px] text-[color:var(--content-neutral-strong,#34404b)] text-ellipsis" data-node-id="16567:25809">
              {content}
            </p>
            {rightIcon &&
              (icon || (
                <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="16567:25810" data-name="Copy">
                  <div className="absolute inset-[8.33%]" data-node-id="I16567:25810;1565:12262" data-name="Live area">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
                  </div>
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
}
