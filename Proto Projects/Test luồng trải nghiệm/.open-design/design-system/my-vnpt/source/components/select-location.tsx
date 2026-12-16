// Source: docsite/source/live-contexts/12834-6089.json (node 12834:6089)
type RadioProps = {
  className?: string;
  size?: "20";
  status?: "Off" | "Active";
};

function Radio({ className, size = "20", status = "Off" }: RadioProps) {
  const isOffAnd20 = status === "Off" && size === "20";
  return (
    <button className={className || `block relative size-[20px] ${isOffAnd20 ? String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid overflow-clip rounded-[var(--radius-rounded-circle,999px)]` : ""}`} id={isOffAnd20 ? "node-4_3379" : "node-4_3376"}>
      {status === "Active" && size === "20" && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusActiveSize20} />}
    </button>
  );
}

type SelectLocationProps = {
  className?: string;
  step?: "01" | "02" | "03" | "04";
};

export default function SelectLocation({ className, step = "01" }: SelectLocationProps) {
  const is02 = step === "02";
  const is02Or03Or04 = ["02", "03", "04"].includes(step);
  const is03 = step === "03";
  const is03Or04 = ["03", "04"].includes(step);
  const is04 = step === "04";
  return (
    <div className={className || "bg-[var(--bg-neutral-white,white)] border border-[#ededed] border-solid content-stretch flex flex-col gap-[var(--spacing-12x,12px)] items-start p-[var(--spacing-16x,16px)] relative rounded-[var(--radius-20x,20px)] w-[343px]"} id={is04 ? "node-12834_6138" : is03 ? "node-12834_6122" : is02 ? "node-12834_6106" : "node-12834_6090"}>
      <div className="content-stretch flex gap-[var(--spacing-inline-16x,16px)] items-center p-[var(--spacing-inset-none,0px)] relative shrink-0 w-full" id={is04 ? "node-12834_6139" : is03 ? "node-12834_6123" : is02 ? "node-12834_6107" : "node-12834_6091"} data-name="Section header">
        <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)]" id={is04 ? "node-I12834_6139-3490_1464" : is03 ? "node-I12834_6123-3490_1464" : is02 ? "node-I12834_6107-3490_1464" : "node-I12834_6091-12504_18276"}>
          Địa chỉ của bạn
        </p>
        {is02Or03Or04 && (
          <div className="content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center relative rounded-[var(--radius-rounded-pill,999px)] shrink-0" id={is04 ? "node-I12834_6139-12489_16937" : is03 ? "node-I12834_6123-12489_16937" : "node-I12834_6107-12489_16937"} data-name="Buttons/ Button">
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" id={is04 ? "node-I12834_6139-12489_16937-4_3691" : is03 ? "node-I12834_6123-12489_16937-4_3691" : "node-I12834_6107-12489_16937-4_3691"}>
              Chọn lại
            </p>
          </div>
        )}
      </div>
      <div className="content-stretch flex gap-[var(--spacing-16x,16px)] items-center relative shrink-0 w-full" id={is04 ? "node-12834_6140" : is03 ? "node-12834_6124" : is02 ? "node-12834_6108" : "node-12834_6092"} data-name="Main container">
        <div className="content-stretch flex flex-col gap-[var(--spacing-2x,2px)] items-center justify-center relative shrink-0" id={is04 ? "node-12834_6141" : is03 ? "node-12834_6125" : is02 ? "node-12834_6109" : "node-12834_6093"} data-name="Step">
          <div className="content-stretch flex items-center py-[var(--spacing-2x,2px)] relative shrink-0" id={is04 ? "node-12834_6142" : is03 ? "node-12834_6126" : is02 ? "node-12834_6110" : "node-12834_6094"} data-name="Step">
            <Radio className={`block cursor-pointer relative shrink-0 size-[20px] ${is02Or03Or04 ? String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid rounded-[var(--radius-rounded-circle,999px)]` : ""}`} status={step === "01" ? "Active" : undefined} />
          </div>
          {is02Or03Or04 && (
            <>
              <div className="bg-[var(--bg-neutral-disabled,#e0e0e0)] h-[16px] relative rounded-[var(--radius-full,999px)] shrink-0 w-[2px]" id={is04 ? "node-12834_6144" : is03 ? "node-12834_6128" : "node-12834_6112"} data-name="Divider" />
              <div className="content-stretch flex items-center py-[var(--spacing-2x,2px)] relative shrink-0" id={is04 ? "node-12834_6145" : is03 ? "node-12834_6129" : "node-12834_6113"} data-name="Step">
                <Radio className={`block cursor-pointer relative shrink-0 size-[20px] ${is03Or04 ? String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid rounded-[var(--radius-rounded-circle,999px)]` : ""}`} status={is02 ? "Active" : undefined} />
              </div>
            </>
          )}
          {is03Or04 && (
            <>
              <div className="bg-[var(--bg-neutral-disabled,#e0e0e0)] h-[16px] relative rounded-[var(--radius-full,999px)] shrink-0 w-[2px]" id={is04 ? "node-12834_6147" : "node-12834_6131"} data-name="Divider" />
              <div className="content-stretch flex items-center py-[var(--spacing-2x,2px)] relative shrink-0" id={is04 ? "node-12834_6148" : "node-12834_6132"} data-name="Step">
                <Radio className={`block cursor-pointer relative shrink-0 size-[20px] ${is04 ? String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-strong,#9aa0a5)] border-solid rounded-[var(--radius-rounded-circle,999px)]` : ""}`} status={is03 ? "Active" : undefined} />
              </div>
            </>
          )}
          {is04 && (
            <>
              <div className="bg-[var(--bg-neutral-disabled,#e0e0e0)] h-[16px] relative rounded-[var(--radius-full,999px)] shrink-0 w-[2px]" data-node-id="12834:6150" data-name="Divider" />
              <div className="content-stretch flex items-center py-[var(--spacing-2x,2px)] relative shrink-0" data-node-id="12834:6151" data-name="Step">
                <Radio className="block cursor-pointer relative shrink-0 size-[20px]" status="Active" />
              </div>
            </>
          )}
        </div>
        <div className={`content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-20x,20px)] items-start min-w-px relative ${is02Or03Or04 ? String.raw`[word-break:break-word] leading-[var(--font-line-height-md,24px)] text-[length:var(--font-size-md,16px)]` : ""}`} id={is04 ? "node-12834_6153" : is03 ? "node-12834_6134" : is02 ? "node-12834_6118" : "node-12834_6102"} data-name="Location">
          <p className={`relative shrink-0 w-full ${is02Or03Or04 ? String.raw`font-[family-name:var(--font-family-ios,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)] text-[color:var(--content-neutral-strong,#34404b)]` : String.raw`[word-break:break-word] font-[family-name:var(--font-family-ios,"SF_Pro_Display:Bold")] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-md,16px)]`}`} id={is04 ? "node-12834_6154" : is03 ? "node-12834_6135" : is02 ? "node-12834_6119" : "node-12834_6103"}>
            {is02Or03Or04 ? "Hà Nội" : "Tỉnh/ Thành phố"}
          </p>
          {is02Or03Or04 && (
            <p className={`relative shrink-0 w-full ${is03Or04 ? String.raw`font-[family-name:var(--font-family-ios,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)] text-[color:var(--content-neutral-strong,#34404b)]` : String.raw`font-[family-name:var(--font-family-ios,"SF_Pro_Display:Bold")] font-[var(--font-weight-bold,normal)] text-[color:var(--content-brand-default,#3079ff)]`}`} id={is04 ? "node-12834_6155" : is03 ? "node-12834_6136" : "node-12834_6120"}>
              {is03Or04 ? "Láng Hạ" : is02 ? "Xã/ Phường" : ""}
            </p>
          )}
          {is03Or04 && (
            <p className={`relative shrink-0 w-full ${is04 ? String.raw`font-[family-name:var(--font-family-ios,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)] text-[color:var(--content-neutral-strong,#34404b)]` : String.raw`font-[family-name:var(--font-family-ios,"SF_Pro_Display:Bold")] font-[var(--font-weight-bold,normal)] text-[color:var(--content-brand-default,#3079ff)]`}`} id={is04 ? "node-12834_6156" : "node-12834_6137"}>
              {is04 ? "Huỳnh Thúc Kháng" : is03 ? "Phố/ Ấp/ Khu" : ""}
            </p>
          )}
          {is04 && (
            <p className="font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] w-full" data-node-id="12834:6157">
              Địa chỉ cụ thể
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
