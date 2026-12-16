// Source: docsite/source/live-contexts/14320-24599.json (node 14320:24599)
type IllustrationMeaningProps = {
  className?: string;
  type?: "Bulk";
};

function IllustrationMeaning({ className, type = "Bulk" }: IllustrationMeaningProps) {
  return (
    <div className={className || "relative size-[200px]"} data-node-id="12489:16660">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-4.8%] max-w-none size-[111.05%] top-[-6.25%]" src={imgTypeBulk} />
      </div>
    </div>
  );
}

type NudgeProps = {
  className?: string;
  button?: boolean;
  description?: string;
  headline?: boolean;
  label?: string;
  type?: "Guideline" | "Infor";
};

export default function Nudge({ className, button = true, description = "eSIM là SIM điện tử, được gửi qua email khách hàng. eSIM chỉ sử dụng được trên các thiết bị di động có hỗ trợ", headline = true, label = "Headline here", type = "Guideline" }: NudgeProps) {
  const isInfor = type === "Infor";
  return (
    <div className={className || `${String.raw`border border-solid content-stretch flex gap-[var(--spacing-inline-12x,12px)] items-start px-[var(--spacing-inset-16x,16px)] py-[var(--spacing-16x,16px)] relative rounded-[var(--radius-20x,20px)] w-[343px] `}${isInfor ? String.raw`bg-[var(--bg-brand-medium,#eaf1ff)] border-[#4788ff]` : String.raw`bg-[var(--bg-warning-medium,#fff2d7)] border-[#faead1]`}`} id={isInfor ? "node-14320_24600" : "node-4_3502"}>
      <IllustrationMeaning className="relative shrink-0 size-[32px]" />
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-12x,12px)] items-start min-w-px relative" id={isInfor ? "node-14320_24602" : "node-4_3511"} data-name="Right">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] w-full" id={isInfor ? "node-14320_24603" : "node-4_3512"} data-name="Content">
          {headline && (
            <p className="font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[length:var(--font-size-md,16px)] w-full" data-node-id="4:3513">
              {label}
            </p>
          )}
          <p className="font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[length:var(--font-size-sm,14px)] w-full" data-node-id="4:3514">
            {description}
          </p>
        </div>
        {button && (
          <div className="content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center p-[var(--spacing-none,0px)] relative rounded-[var(--radius-rounded-pill,999px)] shrink-0" data-node-id="21:21269" data-name="Buttons/ Button">
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="I21:21269;4:3691">
              Label
            </p>
            <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I21:21269;21:20201" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I21:21269;21:20201;9323:37149" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
