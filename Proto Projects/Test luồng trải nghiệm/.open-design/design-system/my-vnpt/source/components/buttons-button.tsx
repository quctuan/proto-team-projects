// Source: docsite/source/live-contexts/4-3572.json (node 4:3572)
type ButtonsButtonProps = {
  className?: string;
  active?: boolean;
  hierarchy?: "Primary" | "Secondary" | "Tertiary" | "Text";
  iconOnly?: boolean;
  iconSwap?: React.ReactNode | null;
  label?: string;
  leadingIcon?: React.ReactNode | null;
  showLabel?: boolean;
  showLeadingIcon?: boolean;
  showTrailingIcon?: boolean;
  size?: "Large" | "Medium" | "Small";
  trailingIcon?: React.ReactNode | null;
};

export default function ButtonsButton({ className, active = true, hierarchy = "Primary", iconOnly = false, iconSwap = null, label = "Label", leadingIcon = null, showLabel = true, showLeadingIcon = true, showTrailingIcon = true, size = "Large", trailingIcon = null }: ButtonsButtonProps) {
  if (hierarchy === "Primary" && size === "Large" && !active && !iconOnly) {
    return (
      <div className={className || "bg-[var(--bg-neutral-disabled,#e0e0e0)] border border-[#ededed] border-solid content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-24x,24px)] py-[var(--spacing-12x,12px)] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="4:3577" data-name="Hierarchy=Primary, Size=Large, Active=Off, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:19970" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:19970;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-disabled,#9aa0a5)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="4:3579">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:20114" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20114;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Secondary" && size === "Large" && active && !iconOnly) {
    return (
      <div className={className || "bg-[var(--bg-brand-medium,#eaf1ff)] border border-[#c6d9ff] border-solid content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-24x,24px)] py-[var(--spacing-12x,12px)] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="4:3581" data-name="Hierarchy=Secondary, Size=Large, Active=On, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:19979" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:19979;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea4} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="4:3583">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:20123" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20123;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea5} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Secondary" && size === "Large" && !active && !iconOnly) {
    return (
      <div className={className || "bg-[var(--bg-neutral-disabled,#e0e0e0)] border border-[#ededed] border-solid content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-24x,24px)] py-[var(--spacing-12x,12px)] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="4:3585" data-name="Hierarchy=Secondary, Size=Large, Active=Off, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:20006" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20006;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-disabled,#9aa0a5)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="4:3587">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:20150" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20150;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Tertiary" && size === "Large" && active && !iconOnly) {
    return (
      <div className={className || "bg-gradient-to-b border border-[#ededed] border-solid content-stretch flex from-[var(--base-white,white)] gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-24x,24px)] py-[var(--spacing-12x,12px)] relative rounded-[var(--radius-rounded-pill,999px)] to-[var(--light-gray-1,#f4f4f4)]"} data-node-id="4:3589" data-name="Hierarchy=Tertiary, Size=Large, Active=On, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:20015" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20015;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea6} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="4:3591">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:20159" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20159;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea7} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Tertiary" && size === "Large" && !active && !iconOnly) {
    return (
      <div className={className || "bg-[var(--bg-neutral-white,white)] border border-[#ededed] border-solid content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-24x,24px)] py-[var(--spacing-12x,12px)] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="4:3593" data-name="Hierarchy=Tertiary, Size=Large, Active=Off, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:20042" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20042;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-disabled,#9aa0a5)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="4:3595">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:20186" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20186;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Text" && size === "Large" && active && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-24x,24px)] py-[var(--spacing-12x,12px)] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="4:3597" data-name="Hierarchy=Text, Size=Large, Active=On, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:20051" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20051;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea4} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="4:3599">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:20195" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20195;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea5} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Text" && size === "Large" && !active && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-24x,24px)] py-[var(--spacing-12x,12px)] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="12419:12070" data-name="Hierarchy=Text, Size=Large, Active=Off, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="12419:12071" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I12419:12071;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-disabled,#9aa0a5)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="12419:12072">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="12419:12073" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I12419:12073;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Secondary" && size === "Medium" && active && !iconOnly) {
    return (
      <div className={className || "bg-[var(--bg-brand-medium,#eaf1ff)] border border-[#c6d9ff] border-solid content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-16x,16px)] py-[10px] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="4:3653" data-name="Hierarchy=Secondary, Size=Medium, Active=On, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:19982" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:19982;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea8} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="4:3655">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:20126" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20126;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea9} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Secondary" && size === "Medium" && !active && !iconOnly) {
    return (
      <div className={className || "bg-[var(--bg-neutral-disabled,#e0e0e0)] border border-[#ededed] border-solid content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-16x,16px)] py-[10px] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="4:3657" data-name="Hierarchy=Secondary, Size=Medium, Active=Off, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:20009" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20009;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea10} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-disabled,#9aa0a5)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="4:3659">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:20153" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20153;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea11} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Tertiary" && size === "Medium" && active && !iconOnly) {
    return (
      <div className={className || "bg-gradient-to-b border border-[#ededed] border-solid content-stretch flex from-[var(--base-white,white)] gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-16x,16px)] py-[10px] relative rounded-[var(--radius-rounded-pill,999px)] to-[var(--light-gray-1,#f4f4f4)]"} data-node-id="4:3661" data-name="Hierarchy=Tertiary, Size=Medium, Active=On, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:20018" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20018;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea12} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="4:3663">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:20162" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20162;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea13} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Tertiary" && size === "Medium" && !active && !iconOnly) {
    return (
      <div className={className || "bg-[var(--bg-neutral-white,white)] border border-[#ededed] border-solid content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-16x,16px)] py-[10px] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="4:3665" data-name="Hierarchy=Tertiary, Size=Medium, Active=Off, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:20045" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20045;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea10} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-disabled,#9aa0a5)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="4:3667">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:20189" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20189;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea11} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Text" && size === "Medium" && active && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-16x,16px)] py-[10px] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="4:3669" data-name="Hierarchy=Text, Size=Medium, Active=On, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:20054" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20054;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea8} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="4:3671">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="21:20198" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:20198;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea9} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (hierarchy === "Text" && size === "Medium" && !active && !iconOnly) {
    return (
      <div className={className || "content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-16x,16px)] py-[10px] relative rounded-[var(--radius-rounded-pill,999px)]"} data-node-id="12419:12074" data-name="Hierarchy=Text, Size=Medium, Active=Off, Icon only=Off">
        {showLeadingIcon &&
          (leadingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12419:12075" data-name="Arrow-left">
              <div className="absolute inset-[8.33%]" data-node-id="I12419:12075;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea10} />
              </div>
            </div>
          ))}
        {showLabel && (
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-disabled,#9aa0a5)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="12419:12076">
            {label}
          </p>
        )}
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12419:12077" data-name="Arrow-right">
              <div className="absolute inset-[8.33%]" data-node-id="I12419:12077;9323:37149" data-name="
// ...truncated
