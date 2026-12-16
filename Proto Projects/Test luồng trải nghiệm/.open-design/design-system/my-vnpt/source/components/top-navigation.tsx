// Source: docsite/source/live-contexts/12564-11487.json (node 12564:11487)
type TopNavigationBarProps = {
  className?: string;
  additionalButton?: boolean;
  leftButton?: boolean;
  mode?: "Native" | "Native - Button" | "Mini App";
  pageName?: boolean;
  rightButton?: boolean;
};

export default function TopNavigationBar({ className, additionalButton = true, leftButton = true, mode = "Native", pageName = true, rightButton = true }: TopNavigationBarProps) {
  const isMiniApp = mode === "Mini App";
  const isNativeButton = mode === "Native - Button";
  return (
    <div className={className || "content-stretch flex gap-[var(--spacing-12x,12px)] items-center px-[var(--spacing-inset-16x,16px)] py-[var(--spacing-12x,12px)] relative w-[375px]"} id={isNativeButton ? "node-13788_7575" : isMiniApp ? "node-12564_11497" : "node-12564_11488"}>
      <div className={`content-stretch flex flex-[1_0_0] items-center min-w-px relative ${["Mini App", "Native - Button"].includes(mode) ? "gap-[12px]" : "gap-[var(--spacing-12x,12px)]"}`} id={isNativeButton ? "node-13788_7576" : isMiniApp ? "node-13384_558" : "node-12825_85"} data-name="Stack">
        {leftButton && (
          <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center p-[var(--spacing-6x,6px)] relative rounded-[32px] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0" data-node-id="12564:11489" data-name="Buttons/ Button Glass">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I12564:11489;11649:12211" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I12564:11489;11649:12211;9323:37142" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
              </div>
            </div>
          </div>
        )}
        {pageName && (
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] justify-center leading-[0] min-w-px relative text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-lg,18px)]" data-node-id="12564:11490">
            <p className="leading-[var(--font-line-height-lg,26px)]">Page name</p>
          </div>
        )}
      </div>
      {mode === "Native" && rightButton && (
        <div className="content-stretch flex gap-[var(--spacing-8x,8px)] items-center relative shrink-0" data-node-id="12564:11491" data-name="Stack">
          {additionalButton && (
            <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center p-[var(--spacing-6x,6px)] relative rounded-[32px] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0" data-node-id="12564:11492" data-name="Buttons/ Button Glass">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I12564:11492;11649:12211" data-name="Type=Line">
                <div className="absolute inset-[8.33%]" data-node-id="I12564:11492;11649:12211;9323:37416" data-name="Live area">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
                </div>
              </div>
            </div>
          )}
          <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex h-[32px] items-center justify-between px-[8px] py-[var(--spacing-4x,4px)] relative rounded-[var(--radius-pill-circle,64px)] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0 w-[72px]" data-node-id="12564:11493" data-name="Support button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12564:11494" data-name="Headphone-mic">
              <div className="absolute inset-[8.33%]" data-node-id="I12564:11494;9323:38485" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
              </div>
            </div>
            <div className="flex h-[20px] items-center justify-center relative shrink-0 w-0" data-node-id="12564:11495">
              <div className="flex-none rotate-90">
                <div className="h-0 relative w-[20px]">
                  <div className="absolute inset-[-0.5px_-2.5%]">
                    <img alt="" className="block max-w-none size-full" src={imgLine24} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 size-[20px]" data-node-id="12564:11496" data-name="House">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
            </div>
          </div>
        </div>
      )}
      {isMiniApp && rightButton && (
        <div className="content-stretch flex gap-[var(--spacing-8x,8px)] items-center relative shrink-0" data-node-id="12564:11500" data-name="Stack">
          {additionalButton && (
            <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center p-[var(--spacing-6x,6px)] relative rounded-[32px] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0" data-node-id="13935:313" data-name="Buttons/ Button Glass">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I13935:313;11649:12211" data-name="Type=Line">
                <div className="absolute inset-[8.33%]" data-node-id="I13935:313;11649:12211;9323:37416" data-name="Live area">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
                </div>
              </div>
            </div>
          )}
          <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex h-[32px] items-center justify-between px-[8px] py-[var(--spacing-4x,4px)] relative rounded-[var(--radius-pill-circle,64px)] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0 w-[72px]" data-node-id="12564:11501" data-name="Support button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12564:11502" data-name="Ellipsis-horizontal">
              <div className="absolute inset-[8.33%]" data-node-id="I12564:11502;9323:38272" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
              </div>
            </div>
            <div className="flex h-[20px] items-center justify-center relative shrink-0 w-0" data-node-id="12564:11503">
              <div className="flex-none rotate-90">
                <div className="h-0 relative w-[20px]">
                  <div className="absolute inset-[-0.5px_-2.5%]">
                    <img alt="" className="block max-w-none size-full" src={imgLine24} />
                  </div>
                </div>
              </div>
            </div>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="12564:11504" data-name="Xmark-small">
              <div className="absolute inset-[8.33%]" data-node-id="I12564:11504;9323:39695" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea4} />
              </div>
            </div>
          </div>
        </div>
      )}
      {isNativeButton && rightButton && (
        <div className="content-stretch flex gap-[var(--spacing-8x,8px)] items-center relative shrink-0" data-node-id="13875:6500" data-name="Stack">
          {additionalButton && (
            <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center p-[var(--spacing-6x,6px)] relative rounded-[32px] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0" data-node-id="13875:6501" data-name="Buttons/ Button Glass">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I13875:6501;11649:12211" data-name="Type=Line">
                <div className="absolute inset-[8.33%]" data-node-id="I13875:6501;11649:12211;9323:37416" data-name="Live area">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
                </div>
              </div>
            </div>
          )}
          <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center pl-[var(--spacing-8x,8px)] pr-[var(--spacing-12x,12px)] py-[6px] relative rounded-[32px] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0" data-node-id="13875:6545" data-name="Buttons/ Button Glass">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I13875:6545;11649:12211" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I13875:6545;11649:12211;9323:39220" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea5} />
              </div>
            </div>
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="I13875:6545;11649:12212">
              Label
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
