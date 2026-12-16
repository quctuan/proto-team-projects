// Source: docsite/source/live-contexts/12542-188.json (node 12542:188)
type SnackbarProps = {
  className?: string;
  icon?: React.ReactNode | null;
  leftIcon?: boolean;
  message?: string;
  showButton?: boolean;
};

export default function Snackbar({ className, icon = null, leftIcon = true, message = "The action has completed", showButton = false }: SnackbarProps) {
  const isNotShowButton = !showButton;
  const isShowButton = showButton;
  return (
    <div className={className || "bg-[var(--bg-neutral-contrast,#34404b)] border border-[rgba(255,255,255,0.8)] border-solid content-stretch flex gap-[8px] h-[56px] items-center justify-center p-[var(--spacing-16x,16px)] relative rounded-[var(--radius-16x,16px)] w-[343px]"} id={isShowButton ? "node-12542_193" : "node-12542_189"}>
      {isNotShowButton &&
        leftIcon &&
        (icon || (
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="12542:190" data-name="Check-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I12542:190;9323:37976" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
        ))}
      {isNotShowButton && (
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] justify-center leading-[0] min-w-px relative text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)]" data-node-id="12542:191">
          <p className="leading-[var(--font-line-height-sm,20px)]">{message}</p>
        </div>
      )}
      {isShowButton && (
        <>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="12542:194" data-name="Check-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I12542:194;9323:37976" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] justify-center leading-[0] min-w-px relative text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)]" data-node-id="12542:195">
            <p className="leading-[var(--font-line-height-sm,20px)]">The action has completed</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="12542:196">
            <p className="leading-[var(--font-line-height-sm,20px)]">Undo</p>
          </div>
        </>
      )}
    </div>
  );
}
