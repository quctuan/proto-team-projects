// Source: docsite/source/live-contexts/4-3779.json (node 4:3779)
type AlertProps = {
  className?: string;
  content?: string;
  label?: string;
  showButtons?: boolean;
  type?: "Neutral" | "Positive" | "Warning" | "Destructive" | "Multiple";
};

export default function Alert({ className, content = "This is alert content.", label = "This is alert content.", showButtons = false, type = "Neutral" }: AlertProps) {
  const isDestructive = type === "Destructive";
  const isMultiple = type === "Multiple";
  const isNeutralOrDestructiveOrWarningOrMultiple = ["Neutral", "Destructive", "Warning", "Multiple"].includes(type);
  const isNeutralOrMultiple = ["Neutral", "Multiple"].includes(type);
  const isPositive = type === "Positive";
  const isWarning = type === "Warning";
  return (
    <div className={className || "bg-[#f4f4f4] border border-[#ededed] border-solid content-stretch flex flex-col gap-[var(--spacing-12x,12px)] items-start justify-center px-[var(--spacing-inset-16x,16px)] py-[var(--spacing-inset-12x,12px)] relative rounded-[var(--radius-16x,16px)] w-[343px]"} id={isMultiple ? "node-4_3792" : isWarning ? "node-4_3789" : isDestructive ? "node-4_3786" : isPositive ? "node-4_3783" : "node-4_3780"}>
      {isNeutralOrDestructiveOrWarningOrMultiple && (
        <div className="content-stretch flex gap-[var(--spacing-16x,16px)] items-center relative shrink-0 w-full" id={isMultiple ? "node-7815_6883" : isWarning ? "node-7815_6875" : isDestructive ? "node-7815_6867" : "node-7815_6409"} data-name="Content">
          {isNeutralOrMultiple && (
            <>
              <div className="overflow-clip relative shrink-0 size-[32px]" id={isMultiple ? "node-21_21072" : "node-21_21053"} data-name="Exclamation-circle">
                <div className="absolute inset-[8.33%]" id={isMultiple ? "node-I21_21072-9323_38289" : "node-I21_21053-9323_38289"} data-name="Live area">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={isMultiple ? imgLiveArea8 : imgLiveArea} />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-2x,2px)] items-start justify-center min-w-px relative" id={isMultiple ? "node-7812_6307" : "node-7812_6207"} data-name="Content">
                {type === "Neutral" && (
                  <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] w-full" data-node-id="4:3782">
                    {content}
                  </p>
                )}
                {isMultiple && (
                  <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] w-full" data-node-id="7812:6308">
                    {label}
                  </p>
                )}
              </div>
            </>
          )}
          {isDestructive && (
            <>
              <div className="overflow-clip relative shrink-0 size-[32px]" data-node-id="21:21062" data-name="Xmark-circle">
                <div className="absolute inset-[8.33%]" data-node-id="I21:21062;9323:39705" data-name="Live area">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea6} />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-2x,2px)] items-start justify-center min-w-px relative" data-node-id="7812:6273" data-name="Content">
                <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] w-full" data-node-id="7812:6275">
                  {content}
                </p>
              </div>
            </>
          )}
          {isWarning && (
            <>
              <div className="overflow-clip relative shrink-0 size-[32px]" data-node-id="21:21067" data-name="Exclamation-triangle">
                <div className="absolute inset-[8.33%]" data-node-id="I21:21067;9323:38303" data-name="Live area">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea7} />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-2x,2px)] items-start justify-center min-w-px relative" data-node-id="7812:6290" data-name="Content">
                <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] w-full" data-node-id="7812:6292">
                  {content}
                </p>
              </div>
            </>
          )}
          {isMultiple && (
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="21:21080" data-name="Chevron-right">
              <div className="absolute inset-[8.33%]" data-node-id="I21:21080;9323:37854" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea9} />
              </div>
            </div>
          )}
        </div>
      )}
      {isNeutralOrDestructiveOrWarningOrMultiple && showButtons && (
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="7815:6552" data-name="Buttons">
          <div className="bg-[var(--bg-brand-medium,#eaf1ff)] border border-[#c6d9ff] border-solid content-stretch flex flex-[1_0_0] gap-[var(--spacing-inline-4x,4px)] items-center justify-center min-w-px px-[var(--spacing-12x,12px)] py-[10px] relative rounded-[var(--radius-rounded-pill,999px)]" data-node-id="7815:6553" data-name="Buttons/ Button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I7815:6553;21:19982" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I7815:6553;21:19982;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
              </div>
            </div>
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="I7815:6553;4:3655">
              Label
            </p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I7815:6553;21:20126" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I7815:6553;21:20126;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
              </div>
            </div>
          </div>
          <div className="bg-[var(--bg-brand-strong,#3079ff)] border border-[#6ed7ff] border-solid content-stretch flex flex-[1_0_0] gap-[var(--spacing-inline-4x,4px)] items-center justify-center min-w-px px-[var(--spacing-12x,12px)] py-[10px] relative rounded-[var(--radius-rounded-pill,999px)]" data-node-id="7815:6554" data-name="Buttons/ Button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I7815:6554;21:19946" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I7815:6554;21:19946;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
              </div>
            </div>
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="I7815:6554;4:3703">
              Label
            </p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I7815:6554;21:20090" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I7815:6554;21:20090;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea4} />
              </div>
            </div>
          </div>
        </div>
      )}
      {isPositive && (
        <div className="content-stretch flex gap-[var(--spacing-16x,16px)] items-center relative shrink-0 w-full" data-node-id="7815:6859">
          <div className="overflow-clip relative shrink-0 size-[32px]" data-node-id="21:21057" data-name="Check-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I21:21057;9323:37976" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea5} />
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-2x,2px)] items-start justify-center min-w-px relative" data-node-id="7812:6256" data-name="Content">
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] w-full" data-node-id="7812:6258">
              {content}
            </p>
          </div>
        </div>
      )}
      {isPositive && showButtons && (
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="7815:6894" data-name="Buttons">
          <div className="bg-[var(--bg-brand-medium,#eaf1ff)] border border-[#c6d9ff] border-solid content-stretch flex flex-[1_0_0] gap-[var(--spacing-inline-4x,4px)] items-center justify-center min-w-px px-[var(--spacing-12x,12px)] py-[10px] relative rounded-[var(--radius-rounded-pill,999px)]" data-node-id="7815:6895" data-name="Buttons/ Button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I7815:6895;21:19982" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I7815:6895;21:19982;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
              </div>
            </div>
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="I7815:6895;4:3655">
              Label
            </p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I7815:6895;21:20126" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I7815:6895;21:20126;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
              </div>
            </div>
          </div>
          <div className="bg-[var(--bg-brand-strong,#3079ff)] border border-[#6ed7ff] border-solid content-stretch flex flex-[1_0_0] gap-[var(--spacing-inline-4x,4px)] items-center justify-center min-w-px px-[var(--spacing-12x,12px)] py-[10px] relative rounded-[var(--radius-rounded-pill,999px)]" data-node-id="7815:6896" data-name="Buttons/ Button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I7815:6896;21:19946" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I7815:6896;21:19946;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
              </div>
            </div>
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="I7815:6896;4:3703">
              Label
            </p>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I7815:6896;21:20090" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I7815:6896;21:20090;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea4} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
