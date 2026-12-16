// Source: docsite/source/live-contexts/11824-1804.json (node 11824:1804)
type FilterProps = {
  className?: string;
  active?: boolean;
  counting?: boolean;
  label?: string;
  leftIcon?: React.ReactNode | null;
  rightIcon?: React.ReactNode | null;
  showLabel?: boolean;
  showLeftIcon?: boolean;
  showRightIcon?: boolean;
  type?: "Filter";
};

export default function Filter({ className, active = true, counting = false, label = "Label", leftIcon = null, rightIcon = null, showLabel = true, showLeftIcon = true, showRightIcon = true, type = "Filter" }: FilterProps) {
  const isFilterAndActive = type === "Filter" && active;
  const isFilterAndNotActive = type === "Filter" && !active;
  return (
    <div className={className || `border border-solid content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center px-[var(--spacing-12x,12px)] py-[var(--spacing-8x,8px)] relative ${isFilterAndNotActive ? String.raw`bg-[var(--bg-neutral-white,white)] border-[#ededed] rounded-[32px]` : String.raw`border-[#4788ff] overflow-clip rounded-[var(--radius-rounded-pill,999px)]`}`} id={isFilterAndNotActive ? "node-11824_1802" : "node-11824_1800"} style={isFilterAndActive ? { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 98 36' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-4.9402 2.1586 -8.8047 -0.71287 92.13 -3.2369)'><stop stop-color='rgba(204,238,255,1)' offset='0'/><stop stop-color='rgba(223,240,251,1)' offset='0.32942'/><stop stop-color='rgba(243,248,251,1)' offset='1'/></radialGradient></defs></svg>\")" } : undefined}>
      {isFilterAndActive &&
        showLeftIcon &&
        (leftIcon || (
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="11824:1768" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I11824:1768;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
        ))}
      {isFilterAndActive && showLabel && (
        <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="11824:1769">
          <p className="leading-[var(--font-line-height-sm,20px)]">{label}</p>
        </div>
      )}
      {isFilterAndActive && counting && (
        <div className="bg-[var(--bg-brand-strong,#3079ff)] content-stretch flex items-center justify-center px-[var(--2x,2px)] py-[var(--spacing-xxs,2px)] relative rounded-[var(--radius-rounded-circle,1000px)] shrink-0 w-[20px]" data-node-id="12662:7226" data-name="Badge">
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-xs,12px)] text-center whitespace-nowrap" data-node-id="I12662:7226;4690:7817">
            2
          </p>
        </div>
      )}
      {isFilterAndActive &&
        showRightIcon &&
        (rightIcon || (
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="11824:1770" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I11824:1770;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
            </div>
          </div>
        ))}
      {isFilterAndNotActive &&
        showLeftIcon &&
        (leftIcon || (
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="11824:1779" data-name="Arrow-left">
            <div className="absolute inset-[8.33%]" data-node-id="I11824:1779;9323:37142" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
            </div>
          </div>
        ))}
      {isFilterAndNotActive && showLabel && (
        <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="11824:1780">
          <p className="leading-[var(--font-line-height-sm,20px)]">{label}</p>
        </div>
      )}
      {isFilterAndNotActive &&
        showRightIcon &&
        (rightIcon || (
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="11824:1781" data-name="Arrow-right">
            <div className="absolute inset-[8.33%]" data-node-id="I11824:1781;9323:37149" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
            </div>
          </div>
        ))}
    </div>
  );
}
