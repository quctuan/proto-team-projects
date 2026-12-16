// Source: docsite/source/live-contexts/13396-18806.json (node 13396:18806)
type SectionHeaderProps = {
  className?: string;
  haveButton?: boolean;
  label?: string;
  size?: "lg" | "md" | "sm";
  text?: string;
  type?: "List item" | "Section";
};

export default function SectionHeader({ className, haveButton = true, label = "Name", size = "lg", text = "Section header", type = "Section" }: SectionHeaderProps) {
  const isListItemAndMdAndHaveButton = type === "List item" && size === "md" && haveButton;
  const isSectionAndMdAndHaveButton = type === "Section" && size === "md" && haveButton;
  const isSectionAndSmAndHaveButton = type === "Section" && size === "sm" && haveButton;
  return (
    <div className={className || `${String.raw`content-stretch flex p-[var(--spacing-inset-none,0px)] relative w-[343px] `}${type === "Section" ? String.raw`gap-[var(--spacing-inline-16x,16px)] items-center` : String.raw`flex-col gap-[var(--spacing-stack-8x,8px)] items-start`}`} id={type === "Section" && size === "sm" && !haveButton ? "node-13396_18824" : isSectionAndSmAndHaveButton ? "node-13396_18821" : isListItemAndMdAndHaveButton ? "node-13396_18816" : type === "Section" && size === "md" && !haveButton ? "node-13838_2125" : type === "Section" && size === "lg" && !haveButton ? "node-13396_18814" : isSectionAndMdAndHaveButton ? "node-13838_2122" : type === "Section" && size === "lg" && haveButton ? "node-13396_18811" : "node-13396_18807"}>
      {type === "List item" && size === "md" && (
        <div className={`content-stretch flex items-center relative shrink-0 w-full ${isListItemAndMdAndHaveButton ? "gap-[8px]" : ""}`} id={isListItemAndMdAndHaveButton ? "node-13396_18817" : "node-13396_18808"} data-name="Title">
          <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)]" data-node-id="13396:18809">
            {text}
          </p>
          {isListItemAndMdAndHaveButton && (
            <div className="content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-4x,4px)] py-[var(--spacing-2x,2px)] relative rounded-[var(--radius-rounded-pill,999px)] shrink-0" data-node-id="13396:18819" data-name="Buttons/ Button">
              <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="I13396:18819;4:3691">
                Label
              </p>
            </div>
          )}
        </div>
      )}
      {type === "Section" && size === "lg" && (
        <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-lg,26px)] min-w-px relative text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-lg,18px)]" data-node-id="13396:18812">
          {label}
        </p>
      )}
      {type === "Section" && size === "md" && (
        <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)]" data-node-id="13838:2123">
          {label}
        </p>
      )}
      {type === "Section" && haveButton && ["lg", "md"].includes(size) && (
        <div className={`${String.raw`content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center relative rounded-[var(--radius-rounded-pill,999px)] shrink-0 `}${isSectionAndMdAndHaveButton ? "" : "p-[var(--spacing-4x,4px)]"}`} id={isSectionAndMdAndHaveButton ? "node-13838_2130" : "node-13396_18813"} data-name="Buttons/ Button">
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" id={isSectionAndMdAndHaveButton ? "node-I13838_2130-4_3691" : "node-I13396_18813-4_3691"}>
            Label
          </p>
        </div>
      )}
      {type === "Section" && size === "sm" && (
        <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)]" data-node-id="13396:18822">
          {label}
        </p>
      )}
      {isSectionAndSmAndHaveButton && (
        <div className="content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center relative rounded-[var(--radius-rounded-pill,999px)] shrink-0" data-node-id="13396:18823" data-name="Buttons/ Button">
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="I13396:18823;4:3691">
            Label
          </p>
        </div>
      )}
    </div>
  );
}
