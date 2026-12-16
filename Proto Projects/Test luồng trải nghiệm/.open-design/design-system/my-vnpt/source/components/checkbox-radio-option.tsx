// Source: docsite/source/live-contexts/4-3373.json (node 4:3373)
type RadioProps = {
  className?: string;
  size?: "24" | "20";
  status?: "Off" | "Disable" | "Active" | "Disable off";
};

export default function Radio({ className, size = "24", status = "Off" }: RadioProps) {
  const isActiveAnd20 = status === "Active" && size === "20";
  const isDisableAnd20 = status === "Disable" && size === "20";
  const isDisableAnd24 = status === "Disable" && size === "24";
  const isDisableOffAnd20 = status === "Disable off" && size === "20";
  const isDisableOffAnd24 = status === "Disable off" && size === "24";
  const isOffAnd20 = status === "Off" && size === "20";
  const isOffAnd24 = status === "Off" && size === "24";
  return (
    <button className={className || `block relative ${isDisableOffAnd20 ? String.raw`bg-[var(--bg-neutral-disabled,#e0e0e0)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid overflow-clip rounded-[var(--radius-rounded-circle,999px)] size-[20px]` : isOffAnd20 ? String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid overflow-clip rounded-[var(--radius-rounded-circle,999px)] size-[20px]` : isDisableOffAnd24 ? String.raw`bg-[var(--bg-neutral-disabled,#e0e0e0)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid overflow-clip rounded-[var(--radius-rounded-circle,999px)] size-[24px]` : isOffAnd24 ? String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid overflow-clip rounded-[var(--radius-rounded-circle,999px)] size-[24px]` : size === "20" && ["Active", "Disable"].includes(status) ? "size-[20px]" : "size-[24px]"}`} id={isDisableOffAnd20 ? "node-4053_78" : isOffAnd20 ? "node-4_3379" : isDisableOffAnd24 ? "node-4816_226" : isOffAnd24 ? "node-4_3378" : isDisableAnd20 ? "node-4053_76" : isActiveAnd20 ? "node-4_3376" : isDisableAnd24 ? "node-4816_223" : "node-4_3374"}>
      {["Active", "Disable"].includes(status) && <img alt="" className="absolute block inset-0 max-w-none size-full" src={isDisableAnd20 ? imgStatusDisableSize20 : isActiveAnd20 ? imgStatusActiveSize20 : isDisableAnd24 ? imgStatusDisableSize24 : imgStatusActiveSize24} />}
    </button>
  );
}

// Source: docsite/source/live-contexts/4-3397.json (node 4:3397)
type CheckBoxProps = {
  className?: string;
  indeterminate?: boolean;
  size?: "24" | "20";
  tyoe?: "Active" | "Disable" | "_Checkbox base" | "Active_Disabled";
};

export default function CheckBox({ className, indeterminate = false, size = "24", tyoe = "Active" }: CheckBoxProps) {
  const isActiveAnd20AndIndeterminate = tyoe === "Active" && size === "20" && indeterminate;
  const isActiveAnd20AndNotIndeterminate = tyoe === "Active" && size === "20" && !indeterminate;
  const isActiveAnd24AndIndeterminate = tyoe === "Active" && size === "24" && indeterminate;
  const isActiveDisabledAnd20AndNotIndeterminate = tyoe === "Active_Disabled" && size === "20" && !indeterminate;
  const isActiveDisabledAnd24AndNotIndeterminate = tyoe === "Active_Disabled" && size === "24" && !indeterminate;
  const isCheckboxBaseAnd20AndNotIndeterminate = tyoe === "_Checkbox base" && size === "20" && !indeterminate;
  const isCheckboxBaseAnd24AndNotIndeterminate = tyoe === "_Checkbox base" && size === "24" && !indeterminate;
  return (
    <div className={className || `relative ${isActiveAnd20AndIndeterminate ? "content-stretch flex items-center justify-center size-[20px]" : isCheckboxBaseAnd20AndNotIndeterminate ? String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid overflow-clip rounded-[var(--radius-6x,6px)] size-[20px]` : size === "20" && !indeterminate && ["Active_Disabled", "Disable"].includes(tyoe) ? String.raw`bg-[var(--bg-neutral-disabled,#e0e0e0)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid overflow-clip rounded-[var(--radius-6x,6px)] size-[20px]` : isActiveAnd20AndNotIndeterminate ? String.raw`bg-[var(--content-brand-default,#3079ff)] overflow-clip rounded-[var(--radius-6x,6px)] size-[20px]` : isActiveAnd24AndIndeterminate ? "content-stretch flex items-center justify-center size-[24px]" : isCheckboxBaseAnd24AndNotIndeterminate ? String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid overflow-clip rounded-[var(--radius-8x,8px)] size-[24px]` : size === "24" && !indeterminate && ["Active_Disabled", "Disable"].includes(tyoe) ? String.raw`bg-[var(--bg-neutral-disabled,#e0e0e0)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid overflow-clip rounded-[var(--radius-8x,8px)] size-[24px]` : String.raw`bg-[var(--content-brand-default,#3079ff)] overflow-clip rounded-[var(--radius-8x,8px)] size-[24px]`}`} id={isActiveAnd20AndIndeterminate ? "node-13042_2956" : tyoe === "Disable" && size === "20" && !indeterminate ? "node-4257_5315" : isCheckboxBaseAnd20AndNotIndeterminate ? "node-4257_5316" : isActiveDisabledAnd20AndNotIndeterminate ? "node-16317_914" : isActiveAnd20AndNotIndeterminate ? "node-4257_5317" : isActiveAnd24AndIndeterminate ? "node-13042_2965" : tyoe === "Disable" && size === "24" && !indeterminate ? "node-2266_131" : isCheckboxBaseAnd24AndNotIndeterminate ? "node-4257_5302" : isActiveDisabledAnd24AndNotIndeterminate ? "node-16316_901" : "node-4257_5303"}>
      {!indeterminate && ["Active", "Active_Disabled"].includes(tyoe) && (
        <div className={`absolute ${tyoe === "Active_Disabled" && !indeterminate ? "inset-[calc(15%-0.7px)]" : "inset-[15%]"}`} id={isActiveDisabledAnd20AndNotIndeterminate ? "node-16317_915" : isActiveAnd20AndNotIndeterminate ? "node-13042_2971" : isActiveDisabledAnd24AndNotIndeterminate ? "node-16316_902" : "node-13042_2969"} data-name="check">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={isActiveDisabledAnd20AndNotIndeterminate ? imgCheck3 : isActiveAnd20AndNotIndeterminate ? imgCheck2 : isActiveDisabledAnd24AndNotIndeterminate ? imgCheck1 : imgCheck} />
        </div>
      )}
      {tyoe === "Active" && indeterminate && (
        <div className={`${String.raw`bg-[var(--bg-brand-strong,#3079ff)] overflow-clip relative shrink-0 `}${isActiveAnd20AndIndeterminate ? "rounded-[var(--spacing-sm,6px)] size-[20px]" : "rounded-[7.2px] size-[24px]"}`} id={isActiveAnd20AndIndeterminate ? "node-13042_2981" : "node-13042_2986"} data-name="_Checkbox base">
          <div className="absolute inset-[15%]" id={isActiveAnd20AndIndeterminate ? "node-13042_2984" : "node-13042_2989"} data-name="minus">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={isActiveAnd20AndIndeterminate ? imgMinus1 : imgMinus} />
          </div>
        </div>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/4-3380.json (node 4:3380)
type RadioOptionProps = {
  className?: string;
  description?: string;
  label?: string;
  showDescription?: boolean;
  showTag?: boolean;
  size?: "Md";
  type?: "Left" | "Right";
};

export default function RadioOption({ className, description = "Label here", label = "Label here", showDescription = false, showTag = false, size = "Md", type = "Right" }: RadioOptionProps) {
  const isLeftAndMd = type === "Left" && size === "Md";
  return (
    <div className={className || "bg-[var(--bg-neutral-white,white)] content-stretch flex gap-[var(--spacing-16x,16px)] items-center px-[var(--spacing-inset-none,0px)] py-[var(--spacing-inset-16x,16px)] relative w-[347px]"} id={isLeftAndMd ? "node-4_3381" : "node-4_3384"}>
      {type === "Right" && size === "Md" && (
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-4x,4px)] items-start justify-center min-w-px relative" data-node-id="4909:141" data-name="Content">
          <div className="content-stretch flex gap-[var(--spacing-4x,4px)] items-center relative shrink-0 w-full" data-node-id="4909:931" data-name="Row">
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="4:3385">
              {label}
            </p>
            {showTag && (
              <div className="bg-[var(--bg-brand-medium,#eaf1ff)] border border-[var(--border-brand-light,#acc9ff)] border-solid content-stretch flex items-center px-[var(--spacing-6x,6px)] py-[var(--spacing-4x,4px)] relative rounded-[var(--radius-rounded-circle,1000px)] shrink-0" data-node-id="4909:928" data-name="Badge">
                <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-xs,12px)] text-center whitespace-nowrap" data-node-id="I4909:928;4690:7817">
                  -20%
                </p>
              </div>
            )}
          </div>
          {showDescription && (
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-[275px]" data-node-id="4909:139">
              {description}
            </p>
          )}
        </div>
      )}
      <div className="bg-[var(--bg-neutral-white,white)] block border border-[var(--border-neutral-strong,#9aa0a5)] border-solid cursor-pointer relative rounded-[var(--radius-rounded-circle,999px)] shrink-0 size-[24px]" id={isLeftAndMd ? "node-4_3382" : "node-4_3386"} data-name="Radio" />
      {isLeftAndMd && (
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-4x,4px)] items-start justify-center min-w-px relative" data-node-id="4909:138" data-name="Content">
          <div className="content-stretch flex gap-[var(--spacing-4x,4px)] items-center relative shrink-0 w-full" data-node-id="4909:935" data-name="Row">
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="4:3383">
              {label}
            </p>
            {showTag && (
              <div className="bg-[var(--bg-brand-medium,#eaf1ff)] border border-[var(--border-brand-light,#acc9ff)] border-solid content-stretch flex items-center px-[var(--spacing-6x,6px)] py-[var(--spacing-4x,4px)] relative rounded-[var(--radius-rounded-circle,1000px)] shrink-0" data-node-id="4909:932" data-name="Badge">
                <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-xs,12px)] text-center whitespace-nowrap" data-node-id="I4909:932;4690:7817">
                  -20%
                </p>
              </div>
            )}
          </div>
          {showDescription && (
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-[275px]" data-node-id="4909:136">
              {description}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/4-3407.json (node 4:3407)
type CheckBoxProps = {
  className?: string;
  indeterminate?: "Off";
  size?: "20";
  tyoe?: "Active";
};

function CheckBox({ className, indeterminate = "Off", size = "20", tyoe = "Active" }: CheckBoxProps) {
  return (
    <div className={className || "bg-[var(--content-brand-default,#3079ff)] size-[20px] overflow-clip relative rounded-[var(--radius-6x,6px)]"} data-node-id="4257:5317">
      <div className="absolute inset-[15%]" data-node-id="13042:2971" data-name="check">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck} />
      </div>
    </div>
  );
}

type CheckboxOptionProps = {
  className?: string;
  showDescription?: boolean;
  showTag?: boolean;
  text?: string;
  type?: "Right" | "Left";
};

export default function CheckboxOption({ className, showDescription = false, showTag = false, text = "Checkbox option", type = "Right" }: CheckboxOptionProps) {
  const isLeft = type === "Left";
  return (
    <div className={className || `${String.raw`content-stretch flex items-center px-[var(--spacing-inset-none,0px)] py-[var(--spacing-12x,12px)] relative w-[343px] `}${isLeft ? String.raw`gap-[var(--spacing-inline-16x,16px)]` : String.raw`gap-[var(--spacing-inline-32x,32px)]`}`} id={isLeft ? "node-4_3411" : "node-4_3408"}>
      {type === "Right" && (
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-4x,4px)] items-center min-w-px relative" data-node-id="14960:340" data-name="Content">
          <div className="content-stretch flex gap-[var(--4x,4px)] items-center relative shrink-0 w-full" data-node-id="14960:409" data-name="Row">
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="4:3409">
              {text}
            </p>
            {showTag && (
              <div className="bg-[var(--bg-brand-medium,#eaf1ff)] border border-[var(--border-brand-light,#acc9ff)] border-solid content-stretch flex items-center px-[var(--spacing-6x,6px)] py-[var(--spacing-4x,4px)] relative rounded-[var(--radius-rounded-circle,1000px)] shrink-0" data-node-id="14960:406" data-name="Badge">
                <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-xs,12px)] text-center whitespace-nowrap" data-node-id="I14960:406;4690:7817">
                  -20%
                </p>
              </div>
            )}
          </div>
          {showDescription && (
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-full" data-node-id="14960:343">
              Label here
            </p>
          )}
        </div>
      )}
      <CheckBox className="bg-[var(--content-brand-default,#3079ff)] size-[20px] overflow-clip relative rounded-[var(--radius-6x,6px)] shrink-0" />
      {isLeft && (
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-4x,4px)] items-center min-w-px relative" data-node-id="14960:361" data-name="Content">
          <div className="content-stretch flex gap-[var(--4x,4px)] items-start relative shrink-0 w-full" data-node-id="14960:413" data-name="Row">
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="4:3413">
              {text}
            </p>
            {showTag && (
              <div className="bg-[var(--bg-brand-medium,#eaf1ff)] border border-[var(--border-brand-light,#acc9ff)] border-solid content-stretch flex items-center px-[var(--spacing-6x,6px)] py-[var(--spacing-4x,4px)] relative rounded-[var(--radius-rounded-circle,1000px)] shrink-0" data-node-id="14960:410" data-name="Badge">
                <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-xs,12px)] text-center whitespace-nowrap" data-node-id="I14960:410;4690:7817">
                  -20%
                </p>
              </div>
            )}
          </div>
          {showDescription && (
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] h-[20px] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-full" data-node-id="14960:359">
              Label here
            </p>
          )}
        </div>
      )}
    </div>
  );
}
