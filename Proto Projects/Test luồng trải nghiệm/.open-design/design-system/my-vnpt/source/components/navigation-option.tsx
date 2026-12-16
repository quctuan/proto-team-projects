// Source: docsite/source/live-contexts/15484-1207.json (node 15484:1207)
type NavigationOptionProps = {
  className?: string;
  description?: boolean;
  description2?: string;
  label?: string;
  leftIcon?: boolean;
  leftIcon1?: boolean;
  leftIcon2?: React.ReactNode | null;
  rightIcon?: boolean;
  rightIcon1?: boolean;
  rightIcon2?: React.ReactNode | null;
  showTag?: boolean;
  type?: "01" | "02";
};

export default function NavigationOption({ className, description = true, description2 = "Send, spend, and receive money around the world for less.", label = "Hold and convert 50+", leftIcon = true, leftIcon1 = true, leftIcon2 = null, rightIcon = true, rightIcon1 = true, rightIcon2 = null, showTag = false, type = "01" }: NavigationOptionProps) {
  const is01 = type === "01";
  const is02 = type === "02";
  return (
    <div className={className || "content-stretch flex items-center justify-between px-[var(--spacing-inset-none,0px)] py-[var(--spacing-inset-12x,12px)] relative w-[343px]"} id={is02 ? "node-4_3523" : "node-3496_391"}>
      <div className={`${String.raw`content-stretch flex gap-[var(--spacing-inline-16x,16px)] items-center relative shrink-0 `}${is02 ? "w-[283px]" : ""}`} id={is02 ? "node-4_3524" : "node-3496_377"} data-name="Left">
        {is01 && leftIcon && (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="3496:379" data-name="Arrow-down-to-bracket">
            <div className="absolute inset-[8.33%]" data-node-id="I3496:379;9323:37247" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
        )}
        {is01 && (
          <div className="content-stretch flex flex-col gap-[var(--spacing-stack-4x,4px)] items-start relative shrink-0 w-[219px]" data-node-id="3496:380" data-name="Content">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="3496:381">
              <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="3496:382">
                Personal account
              </p>
            </div>
            {description && (
              <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-full" data-node-id="3496:384">
                Send, spend, and receive money around the world for less.
              </p>
            )}
          </div>
        )}
        {is02 && leftIcon1 && (
          <div className="bg-gradient-to-b border border-[#ededed] border-solid content-stretch flex from-[var(--base-white,white)] items-center justify-center overflow-clip p-[16px] relative rounded-[999px] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" data-node-id="4:3525" data-name="Icon">
            {leftIcon2 || (
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:21231" data-name="Arrow-down-to-bracket">
                <div className="absolute inset-[8.33%]" data-node-id="I21:21231;9323:37247" data-name="Live area">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
                </div>
              </div>
            )}
          </div>
        )}
        {is02 && (
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-stack-4x,4px)] items-start min-w-px relative" data-node-id="4:3527" data-name="Content">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="3418:133">
              <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] min-w-px relative text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)]" data-node-id="4:3528">
                {label}
              </p>
              {showTag && (
                <div className="bg-[var(--bg-neutral-strong,#e0e0e0)] content-stretch flex gap-[var(--spacing-2x,2px)] items-center justify-center px-[8px] py-[2px] relative rounded-[var(--radius-rounded-pill,999px)] shrink-0" data-node-id="3418:107" data-name="Status/Status chip">
                  <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-neutral-light,#9aa0a5)] text-[length:var(--font-size-xs,12px)] whitespace-nowrap" data-node-id="I3418:107;4:3449">
                    Cancel
                  </p>
                </div>
              )}
            </div>
            {description && (
              <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-full" data-node-id="4:3529">
                {description2}
              </p>
            )}
          </div>
        )}
      </div>
      {is01 && rightIcon && (
        <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="3496:385" data-name="Chevron-right">
          <div className="absolute inset-[8.33%]" data-node-id="I3496:385;9323:37854" data-name="Live area">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
          </div>
        </div>
      )}
      {is02 &&
        rightIcon1 &&
        (rightIcon2 || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:21239" data-name="Chevron-right">
            <div className="absolute inset-[8.33%]" data-node-id="I21:21239;9323:37854" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
            </div>
          </div>
        ))}
    </div>
  );
}
