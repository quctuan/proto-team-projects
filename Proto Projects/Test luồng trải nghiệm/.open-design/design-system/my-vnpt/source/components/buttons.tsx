// Source: docsite/source/live-contexts/11649-12205.json (node 11649:12205)
type ButtonsButtonGlassProps = {
  className?: string;
  iconOnly?: boolean;
  iconSwap?: React.ReactNode | null;
  label?: string;
  leadingIcon?: React.ReactNode | null;
  showLabel?: boolean;
  showLeadingIcon?: boolean;
  showTrailingIcon?: boolean;
  size?: "Large" | "Medium" | "Small";
  trailingIcon?: React.ReactNode | null;
  type?: "Default" | "High contrast";
};

export default function ButtonsButtonGlass({ className, iconOnly = false, iconSwap = null, label = "Label", leadingIcon = null, showLabel = true, showLeadingIcon = true, showTrailingIcon = true, size = "Large", trailingIcon = null, type = "Default" }: ButtonsButtonGlassProps) {
  const isDefaultAndLargeAndIconOnly = type === "Default" && size === "Large" && iconOnly;
  const isDefaultAndLargeAndNotIconOnly = type === "Default" && size === "Large" && !iconOnly;
  const isDefaultAndMediumAndIconOnly = type === "Default" && size === "Medium" && iconOnly;
  const isDefaultAndMediumAndNotIconOnly = type === "Default" && size === "Medium" && !iconOnly;
  const isDefaultAndSmallAndIconOnly = type === "Default" && size === "Small" && iconOnly;
  const isDefaultAndSmallAndNotIconOnly = type === "Default" && size === "Small" && !iconOnly;
  const isHighContrastAndLargeAndIconOnly = type === "High contrast" && size === "Large" && iconOnly;
  const isHighContrastAndLargeAndNotIconOnly = type === "High contrast" && size === "Large" && !iconOnly;
  const isHighContrastAndMediumAndIconOnly = type === "High contrast" && size === "Medium" && iconOnly;
  const isHighContrastAndMediumAndNotIconOnly = type === "High contrast" && size === "Medium" && !iconOnly;
  const isHighContrastAndSmallAndIconOnly = type === "High contrast" && size === "Small" && iconOnly;
  const isHighContrastAndSmallAndNotIconOnly = type === "High contrast" && size === "Small" && !iconOnly;
  return (
    <div className={className || `content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center relative rounded-[32px] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] ${isHighContrastAndSmallAndIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[32px] p-[var(--spacing-8x,8px)]` : isHighContrastAndMediumAndIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[40px] px-[10px] py-[6px]` : isHighContrastAndLargeAndIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[48px] px-[12px] py-[6px]` : isDefaultAndSmallAndIconOnly ? String.raw`bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] h-[32px] p-[var(--spacing-8x,8px)]` : isDefaultAndMediumAndIconOnly ? String.raw`bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] h-[40px] px-[10px] py-[6px]` : isDefaultAndLargeAndIconOnly ? String.raw`bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] h-[48px] px-[12px] py-[6px]` : isHighContrastAndSmallAndNotIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[32px] px-[var(--spacing-16x,16px)] py-[var(--spacing-6x,6px)]` : isDefaultAndSmallAndNotIconOnly ? String.raw`bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] h-[32px] px-[var(--spacing-16x,16px)] py-[var(--spacing-6x,6px)]` : isHighContrastAndMediumAndNotIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[40px] px-[var(--16x,16px)] py-[6px]` : isDefaultAndMediumAndNotIconOnly ? String.raw`bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] h-[40px] px-[var(--16x,16px)] py-[6px]` : isHighContrastAndLargeAndNotIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[48px] px-[var(--24x,24px)] py-[6px]` : String.raw`bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] h-[48px] px-[var(--24x,24px)] py-[6px]`}`} id={isHighContrastAndSmallAndIconOnly ? "node-12974_11327" : isHighContrastAndMediumAndIconOnly ? "node-12974_11325" : isHighContrastAndLargeAndIconOnly ? "node-12974_11323" : isDefaultAndSmallAndIconOnly ? "node-12974_11128" : isDefaultAndMediumAndIconOnly ? "node-12974_11126" : isDefaultAndLargeAndIconOnly ? "node-12974_11124" : isHighContrastAndSmallAndNotIconOnly ? "node-12434_13439" : isDefaultAndSmallAndNotIconOnly ? "node-11649_12214" : isHighContrastAndMediumAndNotIconOnly ? "node-12434_13435" : isDefaultAndMediumAndNotIconOnly ? "node-11649_12210" : isHighContrastAndLargeAndNotIconOnly ? "node-12434_13431" : "node-11649_12206"}>
      {isDefaultAndLargeAndNotIconOnly &&
        showLeadingIcon &&
        (leadingIcon || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="11649:12207" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I11649:12207;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
        ))}
      {isDefaultAndLargeAndNotIconOnly && showLabel && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="11649:12208">
          {label}
        </p>
      )}
      {isDefaultAndLargeAndNotIconOnly &&
        showTrailingIcon &&
        (trailingIcon || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="11649:12209" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I11649:12209;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
            </div>
          </div>
        ))}
      {isHighContrastAndLargeAndNotIconOnly &&
        showLeadingIcon &&
        (leadingIcon || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="12434:13432" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I12434:13432;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
            </div>
          </div>
        ))}
      {isHighContrastAndLargeAndNotIconOnly && showLabel && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="12434:13433">
          {label}
        </p>
      )}
      {isHighContrastAndLargeAndNotIconOnly &&
        showTrailingIcon &&
        (trailingIcon || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="12434:13434" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I12434:13434;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
            </div>
          </div>
        ))}
      {isDefaultAndMediumAndNotIconOnly &&
        showLeadingIcon &&
        (leadingIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="11649:12211" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I11649:12211;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea4} />
            </div>
          </div>
        ))}
      {isDefaultAndMediumAndNotIconOnly && showLabel && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="11649:12212">
          {label}
        </p>
      )}
      {isDefaultAndMediumAndNotIconOnly &&
        showTrailingIcon &&
        (trailingIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="11649:12213" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I11649:12213;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea5} />
            </div>
          </div>
        ))}
      {isHighContrastAndMediumAndNotIconOnly &&
        showLeadingIcon &&
        (leadingIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12434:13436" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I12434:13436;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea6} />
            </div>
          </div>
        ))}
      {isHighContrastAndMediumAndNotIconOnly && showLabel && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="12434:13437">
          {label}
        </p>
      )}
      {isHighContrastAndMediumAndNotIconOnly &&
        showTrailingIcon &&
        (trailingIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12434:13438" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I12434:13438;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea7} />
            </div>
          </div>
        ))}
      {isDefaultAndSmallAndNotIconOnly &&
        showLeadingIcon &&
        (leadingIcon || (
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="11649:12215" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I11649:12215;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea8} />
            </div>
          </div>
        ))}
      {isDefaultAndSmallAndNotIconOnly && showLabel && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="11649:12216">
          {label}
        </p>
      )}
      {isDefaultAndSmallAndNotIconOnly &&
        showTrailingIcon &&
        (trailingIcon || (
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="11649:12217" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I11649:12217;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea9} />
            </div>
          </div>
        ))}
      {isHighContrastAndSmallAndNotIconOnly &&
        showLeadingIcon &&
        (leadingIcon || (
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="12434:13440" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I12434:13440;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea10} />
            </div>
          </div>
        ))}
      {isHighContrastAndSmallAndNotIconOnly && showLabel && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="12434:13441">
          {label}
        </p>
      )}
      {isHighContrastAndSmallAndNotIconOnly &&
        showTrailingIcon &&
        (trailingIcon || (
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="12434:13442" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I12434:13442;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea11} />
            </div>
          </div>
        ))}
      {isDefaultAndLargeAndIconOnly &&
        (iconSwap || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="12974:11125" data-name="Square">
            <div className="absolute inset-[8.33%]" data-node-id="I12974:11125;9323:39220" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea12} />
            </div>
          </div>
        ))}
      {isDefaultAndMediumAndIconOnly &&
        (iconSwap || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12974:11127" data-name="Square">
            <div className="absolute inset-[8.33%]" data-node-id="I12974:11127;9323:39220" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea13} />
            </div>
          </div>
        ))}
      {isDefaultAndSmallAndIconOnly &&
        (iconSwap || (
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="12974:11129" data-name="Square">
            <div className="absolute inset-[8.33%]" data-node-id="I12974:11129;9323:39220" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea14} />
            </div>
          </div>
        ))}
      {isHighContrastAndLargeAndIconOnly &&
        (iconSwap || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="12974:11324" data-name="Square">
            <div className="absolute inset-[8.33%]" data-node-id="I12974:11324;9323:39220" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea15} />
            </div>
          </div>
        ))}
      {isHighContrastAndMediumAndIconOnly &&
        (iconSwap || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12974:11326" data-name="Square">
            <div className="absolute inset-[8.33%]" data-node-id="I12974:11326;9323:39220" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea16} />
            </div>
          </div>
        ))}
      {isHighContrastAndSmallAndIconOnly &&
        (iconSwap || (
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="12974:11328" data-name="Square">
            <div className="absolute inset-[8.33%]" data-node-id="I12974:11328;9323:39220" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea17} />
            </div>
          </div>
        ))}
    </div>
  );
}

// Source: docsite/source/live-contexts/13471-19931.json (node 13471:19931)
type ButtonsButtonWithoutGlassProps = {
  className?: string;
  iconOnly?: boolean;
  iconSwap?: React.ReactNode | null;
  label?: string;
  leadingIcon?: React.ReactNode | null;
  showLabel?: boolean;
  showLeadingIcon?: boolean;
  showTrailingIcon?: boolean;
  size?: "Large" | "Medium" | "Small";
  trailingIcon?: React.ReactNode | null;
  type?: "Default" | "High contrast";
};

export default function ButtonsButtonWithoutGlass({ className, iconOnly = false, iconSwap = null, label = "Label", leadingIcon = null, showLabel = true, showLeadingIcon = true, showTrailingIcon = true, size = "Large", trailingIcon = null, type = "Default" }: ButtonsButtonWithoutGlassProps) {
  const isDefaultAndLargeAndIconOnly = type === "Default" && size === "Large" && iconOnly;
  const isDefaultAndLargeAndNotIconOnly = type === "Default" && size === "Large" && !iconOnly;
  const isDefaultAndMediumAndIconOnly = type === "Default" && size === "Medium" && iconOnly;
  const isDefaultAndMediumAndNotIconOnly = type === "Default" && size === "Medium" && !iconOnly;
  const isDefaultAndSmallAndIconOnly = type === "Default" && size === "Small" && iconOnly;
  const isDefaultAndSmallAndNotIconOnly = type === "Default" && size === "Small" && !iconOnly;
  const isHighContrastAndLargeAndIconOnly = type === "High contrast" && size === "Large" && iconOnly;
  const isHighContrastAndLargeAndNotIconOnly = type === "High contrast" && size === "Large" && !iconOnly;
  const isHighContrastAndMediumAndIconOnly = type === "High contrast" && size === "Medium" && iconOnly;
  const isHighContrastAndMediumAndNotIconOnly = type === "High contrast" && size === "Medium" && !iconOnly;
  const isHighContrastAndSmallAndIconOnly = type === "High contrast" && size === "Small" && iconOnly;
  const isHighContrastAndSmallAndNotIconOnly = type === "High contrast" && size === "Small" && !iconOnly;
  return (
    <div className={className || `backdrop-blur-[8px] border border-[rgba(255,255,255,0.8)] border-solid content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center relative rounded-[32px] ${isHighContrastAndSmallAndIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[32px] p-[var(--spacing-8x,8px)]` : isHighContrastAndMediumAndIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[40px] px-[10px] py-[6px]` : isHighContrastAndLargeAndIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[48px] px-[12px] py-[6px]` : isDefaultAndSmallAndIconOnly ? String.raw`bg-[var(--transparent-white-white-80,rgba(255,255,255,0.8))] h-[32px] p-[var(--spacing-8x,8px)]` : isDefaultAndMediumAndIconOnly ? String.raw`bg-[var(--transparent-white-white-80,rgba(255,255,255,0.8))] h-[40px] px-[10px] py-[6px]` : isDefaultAndLargeAndIconOnly ? String.raw`bg-[var(--transparent-white-white-80,rgba(255,255,255,0.8))] h-[48px] px-[12px] py-[6px]` : isHighContrastAndSmallAndNotIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[32px] px-[var(--spacing-16x,16px)] py-[var(--spacing-6x,6px)]` : isDefaultAndSmallAndNotIconOnly ? String.raw`bg-[var(--transparent-white-white-80,rgba(255,255,255,0.8))] h-[32px] px-[var(--spacing-16x,16px)] py-[var(--spacing-6x,6px)]` : isHighContrastAndMediumAndNotIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[40px] px-[var(--16x,16px)] py-[6px]` : isDefaultAndMediumAndNotIconOnly ? String.raw`bg-[var(--transparent-white-white-80,rgba(255,255,255,0.8))] h-[40px] px-[var(--16x,16px)] py-[6px]` : isHighContrastAndLargeAndNotIconOnly ? String.raw`bg-[var(--transparent-white-white-10,rgba(255,255,255,0.1))] h-[48px] px-[var(--24x,24px)] py-[6px]` : String.raw`bg-[var(--transparent-white-white-80,rgba(255,255,255,0.8))] h-[48px] px-[var(--24x,24px)] py-[6px]`}`} id={isHighContrastAndSmallAndIconOnly ? "node-13471_19966" : isHighContrastAndMediumAndIconOnly ? "node-13471_19964" : isHighContrastAndLargeAndIconOnly ? "node-13471_19962" : isDefaultAndSmallAndIconOnly ? "node-13471_19960" : isDefaultAndMediumAndIconOnly ? "node-13471_19958" : isDefaultAndLargeAndIconOnly ? "node-13471_19956" : isHighContrastAndSmallAndNotIconOnly ? "node-13471_19952" : isDefaultAndSmallAndNotIconOnly ? "node-13471_19948" : isHighContrastAndMediumAndNotIconOnly ? "node-13471_19944" : isDefaultAndMediumAndNotIconOnly ? "node-13471_19940" : isHighContrastAndLargeAndNotIconOnly ? "node-13471_19936" : "node-13471_19932"}>
      {isDefaultAndLargeAndNotIconOnly &&
        showLeadingIcon &&
        (leadingIcon || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="13471:19933" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I13471:19933;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
        ))}
      {isDefaultAndLargeAndNotIconOnly && showLabel && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="13471:19934">
          {label}
        </p>
      )}
      {isDefaultAndLargeAndNotIconOnly &&
        showTrailingIcon &&
        (trailingIcon || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="13471:19935" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I13471:19935;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
            </div>
          </div>
        ))}
      {isHighContrastAndLargeAndNotIconOnly &&
        showLeadingIcon &&
        (leadingIcon || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="13471:19937" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I13471:19937;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
            </div>
          </div>
        ))}
      {isHighContrastAndLargeAndNotIconOnly && showLabel && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="13471:19938">
          {label}
        </p>
      )}
      {isHighContrastAndLargeAndNotIconOnly &&
        showTrailingIcon &&
        (trailingIcon || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="13471:19939" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I13471:19939;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
            </div>
          </div>
        ))}
      {isDefaultAndMediumAndNotIconOnly &&
        showLeadingIcon &&
        (leadingIcon || (
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="13471:19941" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I13471:19941;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea4} />
            </div>
          </div>
        ))}
      {isDefaultAndMediumAndNotIconOnly && showLabel && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="13471:19942">
          
// ...truncated
