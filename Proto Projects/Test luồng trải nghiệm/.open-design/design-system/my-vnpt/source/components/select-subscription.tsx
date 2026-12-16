// Source: docsite/source/live-contexts/17966-1067.json (node 17966:1067)
const imgImage = "/gallery/illustrations/11853-177@2x.png";
const imgLiveArea = "/gallery/icons/9323-37867@4x.png";
type SelectSubscriptionProps = {
  className?: string;
  type?: "Single";
};

function SelectSubscription({ className, type = "Single" }: SelectSubscriptionProps) {
  return (
    <div className={className || "bg-[var(--bg-neutral-white,white)] border border-[#c6d9ff] border-solid content-stretch drop-shadow-[0px_4px_16px_#0a0d1214] flex gap-[var(--spacing-12x,12px)] items-center p-[var(--spacing-12x,12px)] relative rounded-[var(--radius-16x,16px)] w-[343px]"} data-node-id="17966:1067">
      <div className="content-stretch flex gap-[var(--spacing-4x,4px)] items-center relative shrink-0" data-node-id="17966:1068" data-name="left">
        <div className="flex items-center justify-center relative shrink-0" data-node-id="17966:1069">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="overflow-clip relative size-[20px]" data-name="Illustration/ Meaning">
              <div className="absolute left-[-2.92px] size-[25.833px] top-[-2.92px]" data-node-id="I17966:1069;11853:178" data-name="Image">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center leading-[0] overflow-hidden relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] text-ellipsis whitespace-nowrap" data-node-id="17966:1070">
          <p className="leading-[var(--font-line-height-sm,20px)] overflow-hidden text-[14px] text-ellipsis">Trả trước</p>
        </div>
      </div>
      <div className="bg-[#e0e0e0] h-[16px] relative shrink-0 w-px" data-node-id="17966:1071" data-name="divider" />
      <div className="content-stretch flex flex-[1_0_0] gap-[var(--spacing-8x,8px)] items-center min-w-px p-[var(--spacing-none,0px)] relative rounded-[var(--radius-12x,12px)]" data-node-id="17966:1072" data-name="right">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] justify-center leading-[0] min-w-px overflow-hidden relative text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)] text-ellipsis whitespace-nowrap" data-node-id="17966:1073">
          <p className="leading-[var(--font-line-height-sm,20px)] overflow-hidden text-[14px] text-ellipsis">0842 916 666</p>
        </div>
        <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="17966:1074" data-name="Chevron-down">
          <div className="absolute inset-[8.33%]" data-node-id="I17966:1074;9323:37868" data-name="Live area">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SelectSubscription1() {
  return <SelectSubscription className="bg-[var(--bg-neutral-white,white)] border border-[#c6d9ff] border-solid content-stretch drop-shadow-[0px_4px_16px_#0a0d1214] flex gap-[var(--spacing-12x,12px)] items-center p-[var(--spacing-12x,12px)] relative rounded-[var(--radius-16x,16px)] size-full" type="Single" />;
}

// Source: docsite/source/live-contexts/17971-36713.json (node 17971:36713)
const imgAvatar = "/assets/a50ed49b-862f-4271-a7ff-d937e90adbef.png";
const imgLiveArea = "/gallery/icons/9323-37867@4x.png";
type SelectSubscriptionProps = {
  className?: string;
  showBadge?: boolean;
  type?: "Single" | "Multiple";
};

function SelectSubscription({ className, showBadge = true, type = "Single" }: SelectSubscriptionProps) {
  const isMultiple = type === "Multiple";
  return (
    <div className={className || "bg-[var(--bg-neutral-white,white)] border border-[#c6d9ff] border-solid content-stretch drop-shadow-[0px_4px_16px_#0a0d1214] flex gap-[var(--spacing-12x,12px)] items-center p-[var(--spacing-12x,12px)] relative rounded-[var(--radius-20x,20px)] w-[343px]"} data-node-id="17971:36713">
      <div className="relative shrink-0 size-[40px]" data-node-id="17971:36714" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAvatar} />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--spacing-none,0px)] items-start min-w-px relative" data-node-id="17971:36715" data-name="Content">
        <div className="content-stretch flex gap-[var(--spacing-4x,4px)] items-center relative shrink-0 w-full" data-node-id="17971:36716" data-name="Text stack">
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] overflow-hidden relative shrink-0 text-[14px] text-[color:var(--content-neutral-strong,#34404b)] text-ellipsis whitespace-nowrap" data-node-id="17971:36717">0842 916 666</p>
          {showBadge && (
            <div className="bg-[var(--bg-neutral-light,#f4f4f4)] border border-[var(--border-neutral-medium,#e0e0e0)] border-solid content-stretch flex items-center px-[var(--spacing-6x,6px)] py-[var(--spacing-2x,2px)] relative rounded-[var(--radius-rounded-circle,1000px)] shrink-0" data-node-id="17971:36718" data-name="Badge">
              <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[14px] text-[color:var(--content-neutral-strong,#34404b)] whitespace-nowrap">Label</p>
            </div>
          )}
        </div>
        <div className="content-stretch flex gap-[var(--spacing-4x,4px)] items-center relative shrink-0 w-full" data-node-id="17971:36719" data-name="Text stack">
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] overflow-hidden relative shrink-0 text-[14px] text-[color:var(--content-neutral-medium,#717981)] text-ellipsis whitespace-nowrap" data-node-id="17971:36720">Tôi</p>
          <div className="bg-[var(--content-neutral-medium,#717981)] relative shrink-0 size-[4px] rounded-full" data-node-id="17971:36721" data-name="Dot" />
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] overflow-hidden relative shrink-0 text-[14px] text-[color:var(--content-neutral-medium,#717981)] text-ellipsis whitespace-nowrap" data-node-id="17971:36722">Nhóm Gia đình Hạ Long</p>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="17971:36723" data-name="Chevron-down">
        <div className="absolute inset-[8.33%]" data-node-id="I17971:36723;9323:37868" data-name="Live area">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
        </div>
      </div>
    </div>
  );
}

export default function SelectSubscription2() {
  return <SelectSubscription className="bg-[var(--bg-neutral-white,white)] border border-[#c6d9ff] border-solid content-stretch drop-shadow-[0px_4px_16px_#0a0d1214] flex gap-[var(--spacing-12x,12px)] items-center p-[var(--spacing-12x,12px)] relative rounded-[var(--radius-20x,20px)] size-full" showBadge={true} type="Multiple" />;
}
