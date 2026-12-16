// Source: docsite/source/live-contexts/4-3850.json (node 4:3850)
type SegmentedControlElementProps = {
  className?: string;
  label?: string;
  showIcon?: boolean;
  showNoti?: boolean;
  showTag?: boolean;
  type?: "Active" | "Default";
};

export default function SegmentedControlElement({ className, label = "Name", showIcon = false, showNoti = false, showTag = false, type = "Active" }: SegmentedControlElementProps) {
  const isDefault = type === "Default";
  return (
    <div className={className || `content-stretch flex gap-[var(--spacing-6x,6px)] items-center justify-center px-[var(--spacing-12x,12px)] py-[var(--spacing-8x,8px)] relative w-[167.5px] ${isDefault ? "rounded-[var(--radius-12x,12px)]" : String.raw`bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] rounded-[var(--radius-full,999px)] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)]`}`} id={isDefault ? "node-4_3853" : "node-4_3851"}>
      {showNoti && (
        <div className="relative shrink-0 size-[8px]" data-node-id="4756:571" data-name="_Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
        </div>
      )}
      <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] text-center whitespace-nowrap" data-node-id="4:3852">
        {label}
      </p>
      {showIcon && (
        <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="5134:3202" data-name="Present-box">
          <div className="absolute inset-[8.33%]" data-node-id="I5134:3202;9323:38873" data-name="Live area">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
          </div>
        </div>
      )}
      {showTag && (
        <div className="bg-[var(--bg-brand-medium,#eaf1ff)] border border-[var(--border-brand-light,#acc9ff)] border-solid content-stretch flex items-center px-[var(--spacing-md,8px)] py-[var(--spacing-4x,4px)] relative rounded-[var(--radius-rounded-circle,1000px)] shrink-0" data-node-id="4906:1044" data-name="Badge">
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-xs,12px)] text-center whitespace-nowrap" data-node-id="I4906:1044;4690:7817">
            -20%
          </p>
        </div>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/14076-2312.json (node 14076:2312)
type TabStatesProps = {
  className?: string;
  icon?: boolean;
  selected?: boolean;
  showLeft?: boolean;
  showRight?: boolean;
};

export default function TabStates({ className, icon = false, selected = true, showLeft = true, showRight = true }: TabStatesProps) {
  const isNotSelected = !selected;
  const isSelected = selected;
  return (
    <div className={className || `content-stretch flex relative w-[127px] ${isNotSelected ? String.raw`gap-[var(--spacing-inline-8x,8px)] items-center justify-center px-[var(--spacing-inset-16x,16px)] py-[var(--spacing-12x,12px)] rounded-tl-[var(--radius-20x,20px)] rounded-tr-[var(--radius-20x,20px)]` : "drop-shadow-[0px_4px_16px_rgba(10,13,18,0.08)] items-end"}`} id={isNotSelected ? "node-14076_2310" : "node-14076_2311"}>
      {isSelected && (
        <div className="bg-[var(--bg-neutral-white,white)] content-stretch flex flex-[1_0_0] gap-[var(--spacing-inline-8x,8px)] items-center justify-center min-w-px px-[var(--spacing-inset-16x,16px)] py-[var(--spacing-12x,12px)] relative rounded-tl-[var(--radius-20x,20px)] rounded-tr-[var(--radius-20x,20px)]" data-node-id="14074:2203" data-name="Mid">
          {icon && (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="14189:2747" data-name="Square">
              <div className="absolute inset-[8.33%]" data-node-id="I14189:2747;9323:39223" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
              </div>
            </div>
          )}
          <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] justify-center leading-[0] relative shrink-0 text-[0px] text-[color:var(--content-neutral-strong,#34404b)] whitespace-nowrap" data-node-id="14074:2204">
            <p className="font-['SF_Pro_Display:Bold'] leading-[20px] not-italic text-[#3079ff] text-[14px]">Tab label</p>
          </div>
        </div>
      )}
      {isSelected && showRight && (
        <div className="absolute bottom-0 content-stretch flex items-end right-[-12px] top-0" data-node-id="14074:2205" data-name="Right">
          <div className="h-[16.5px] relative shrink-0 w-[12px]" data-node-id="14074:2206">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3361} />
          </div>
        </div>
      )}
      {isSelected && showLeft && (
        <div className="absolute bottom-0 content-stretch flex items-end left-[-12px] top-0" data-node-id="14074:2201" data-name="Left">
          <div className="flex items-center justify-center relative shrink-0" data-node-id="14086:4118">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[16.5px] relative w-[12px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3362} />
              </div>
            </div>
          </div>
        </div>
      )}
      {isNotSelected && icon && (
        <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="14189:2766" data-name="Square">
          <div className="absolute inset-[8.33%]" data-node-id="I14189:2766;9323:39223" data-name="Live area">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
          </div>
        </div>
      )}
      {isNotSelected && (
        <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="14076:2309">
          <p className="leading-[var(--font-line-height-sm,20px)]">Tab label</p>
        </div>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/14004-2254.json (node 14004:2254)
type PillTabsProps = {
  className?: string;
  label?: string;
  leftIcon?: React.ReactNode | null;
  rightIcon?: React.ReactNode | null;
  showLabel?: boolean;
  showLeftIcon?: boolean;
  showRightIcon?: boolean;
  state?: "Normal" | "Selected" | "Disabled";
};

export default function PillTabs({ className, label = "Label", leftIcon = null, rightIcon = null, showLabel = true, showLeftIcon = true, showRightIcon = true, state = "Selected" }: PillTabsProps) {
  const isDisabled = state === "Disabled";
  const isNormal = state === "Normal";
  const isSelected = state === "Selected";
  return (
    <div className={className || `border border-solid content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center px-[var(--spacing-16x,16px)] py-[var(--spacing-8x,8px)] relative rounded-[32px] ${["Normal", "Disabled"].includes(state) ? String.raw`bg-[var(--bg-neutral-white,white)] border-[#ededed]` : String.raw`bg-[var(--bg-neutral-contrast,#34404b)] border-[rgba(255,255,255,0.8)]`}`} id={isDisabled ? "node-14668_2210" : isNormal ? "node-11824_1803" : "node-11824_1801"}>
      {isSelected &&
        showLeftIcon &&
        (leftIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12756:170" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I12756:170;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
        ))}
      {isSelected && showLabel && (
        <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="11824:1776">
          <p className="leading-[var(--font-line-height-sm,20px)]">{label}</p>
        </div>
      )}
      {isSelected &&
        showRightIcon &&
        (rightIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12756:171" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I12756:171;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
            </div>
          </div>
        ))}
      {isNormal &&
        showLeftIcon &&
        (leftIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12756:157" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I12756:157;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
            </div>
          </div>
        ))}
      {isNormal && showLabel && (
        <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="11824:1765">
          <p className="leading-[var(--font-line-height-sm,20px)]">{label}</p>
        </div>
      )}
      {isNormal &&
        showRightIcon &&
        (rightIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12756:158" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I12756:158;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
            </div>
          </div>
        ))}
      {isDisabled &&
        showLeftIcon &&
        (leftIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="14668:2211" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I14668:2211;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea4} />
            </div>
          </div>
        ))}
      {isDisabled && showLabel && (
        <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--content-neutral-disabled,#9aa0a5)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="14668:2212">
          <p className="leading-[var(--font-line-height-sm,20px)]">{label}</p>
        </div>
      )}
      {isDisabled &&
        showRightIcon &&
        (rightIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="14668:2213" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I14668:2213;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea5} />
            </div>
          </div>
        ))}
    </div>
  );
}

// Source: docsite/source/live-contexts/4-3855.json (node 4:3855)
type SegmentedControlElementProps = {
  className?: string;
  label?: string;
  showIcon?: boolean;
  showNoti?: boolean;
  showTag?: boolean;
  type?: "Active" | "Default";
};

function SegmentedControlElement({ className, label = "Name", showIcon = false, showNoti = false, showTag = false, type = "Active" }: SegmentedControlElementProps) {
  const isDefault = type === "Default";
  return (
    <div className={className || `content-stretch flex gap-[var(--spacing-6x,6px)] items-center justify-center px-[var(--spacing-12x,12px)] py-[var(--spacing-8x,8px)] relative w-[167.5px] ${isDefault ? "rounded-[var(--radius-12x,12px)]" : String.raw`bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] rounded-[var(--radius-full,999px)] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)]`}`} id={isDefault ? "node-4_3853" : "node-4_3851"}>
      {showNoti && (
        <div className="relative shrink-0 size-[8px]" data-node-id="4756:571" data-name="_Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
        </div>
      )}
      <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] text-center whitespace-nowrap" data-node-id="4:3852">
        {label}
      </p>
      {showIcon && (
        <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="5134:3202" data-name="Present-box">
          <div className="absolute inset-[8.33%]" data-node-id="I5134:3202;9323:38873" data-name="Live area">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
          </div>
        </div>
      )}
      {showTag && (
        <div className="bg-[var(--bg-brand-medium,#eaf1ff)] border border-[var(--border-brand-light,#acc9ff)] border-solid content-stretch flex items-center px-[var(--spacing-md,8px)] py-[var(--spacing-4x,4px)] relative rounded-[var(--radius-rounded-circle,1000px)] shrink-0" data-node-id="4906:1044" data-name="Badge">
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-xs,12px)] text-center whitespace-nowrap" data-node-id="I4906:1044;4690:7817">
            -20%
          </p>
        </div>
      )}
    </div>
  );
}

type SegmentedControlProps = {
  className?: string;
  number?: "2" | "3";
  size?: "lg" | "sm";
};

export default function SegmentedControl({ className, number = "2", size = "lg" }: SegmentedControlProps) {
  const is2AndLg = number === "2" && size === "lg";
  const is2AndSm = number === "2" && size === "sm";
  const is3AndLg = number === "3" && size === "lg";
  const is3AndSm = number === "3" && size === "sm";
  const isSm = size === "sm";
  return (
    <div className={className || `${String.raw`bg-[var(--bg-neutral-light,#f4f4f4)] content-stretch flex items-center overflow-clip p-[4px] relative rounded-[var(--radius-full,999px)] `}${is3AndSm ? "" : "w-[343px]"}`} id={is3AndSm ? "node-4717_1501" : is3AndLg ? "node-4_3859" : is2AndSm ? "node-4717_1498" : "node-4_3856"}>
      {(is2AndLg || isSm) && (
        <>
          <div className={`${String.raw`bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex gap-[var(--spacing-6x,6px)] items-center justify-center px-[var(--spacing-12x,12px)] py-[var(--spacing-8x,8px)] relative rounded-[var(--radius-full,999px)] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] `}${is3AndSm ? "shrink-0 w-[111.667px]" : "flex-[1_0_0] min-w-px"}`} id={is3AndSm ? "node-4717_1502" : is2AndSm ? "node-4717_1499" : "node-4_3857"} data-name="_Segmented control/Element">
            <p className={`${String.raw`[word-break:break-word] font-[family-name:var(--font-family-ios,"SF_Pro_Display:Medium")] font-[var(--font-weight-medium,normal)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-center whitespace-nowrap `}${isSm ? String.raw`leading-[var(--font-line-height-md,20px)] text-[length:var(--font-size-md,14px)]` : String.raw`leading-[var(--font-line-height-md,24px)] text-[length:var(--font-size-md,16px)]`}`} id={is3AndSm ? "node-I4717_1502-4_3852" : is2AndSm ? "node-I4717_1499-4_3852" : "node-I4_3857-4_3852"}>
              Name
            </p>
          </div>
          <div className={`content-stretch flex gap-[var(--spacing-6x,6px)] items-center justify-center px-[var(--spacing-12x,12px)] py-[var(--spacing-8x,8px)] relative rounded-[var(--radius-12x,12px)] ${is3AndSm ? "shrink-0 w-[111.667px]" : "flex-[1_0_0] min-w-px"}`} id={is3AndSm ? "node-4717_1503" : is2AndSm ? "node-4717_1500" : "node-4_3858"} data-name="_Segmented control/Element">
            <p className={`${String.raw`[word-break:break-word] font-[family-name:var(--font-family-ios,"SF_Pro_Display:Medium")] font-[var(--font-weight-medium,normal)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-center whitespace-nowrap `}${isSm ? String.raw`leading-[var(--font-line-height-md,20px)] text-[length:var(--font-size-md,14px)]` : String.raw`leading-[var(--font-line-height-md,24px)] text-[length:var(--font-size-md,16px)]`}`} id={is3AndSm ? "node-I4717_1503-4_3854" : is2AndSm ? "node-I4717_1500-4_3854" : "node-I4_3858-4_3854"}>
              Name
            </p>
          </div>
        </>
      )}
      {is3AndLg && (
        <>
          <SegmentedControlElement className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex flex-[1_0_0] gap-[var(--spacing-6x,6px)] items-center justify-center min-w-px px-[var(--spacing-12x,12px)] py-[var(--spacing-8x,8px)] relative rounded-[var(--radius-full,999px)] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)]" />
          <SegmentedControlElement className="content-stretch flex flex-[1_0_0] gap-[var(--spacing-6x,6px)] items-center justify-center min-w-px px-[var(--spacing-12x,12px)] py-[var(--spacing-8x,8px)] relative rounded-[var(--radius-12x,12px)]" type="Default" />
          <SegmentedControlElement className="content-stretch flex flex-[1_0_0] gap-[var(--spacing-6x,6px)] items-center justify-center min-w-px px-[var(--spacing-12x,12px)] py-[var(--spacing-8x,8px)] relative rounded-[var(--radius-12x,12px)]" type="Default" />
        </>
      )}
      {is3AndSm && (
        <div className="content-stretch flex gap-[var(--spacing-6x,6px)] items-center justify-center px-[var(--spacing-12x,12px)] py-[var(--spacing-8x,8px)] relative rounded-[var(--radius-12x,12px)] shrink-0 w-[111.667px]" data-node-id="4717:1504" data-name="_Segmented control/Element">
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-md,20px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,14px)] text-center whitespace-nowrap" data-node-id="I4717:1504;4:3854">
            Name
          </p>
        </div>
      )}
    </div>
  );
}
