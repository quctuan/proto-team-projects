// Source: docsite/source/live-contexts/10376-13978.json (node 10376:13978)
type TitleDescriptionProps = {
  className?: string;
  descContent?: string;
  description?: boolean;
  title?: string;
  type?: "Dark" | "Light";
};

export default function TitleDescription({ className, descContent = "Description text", description = true, title = "Title", type = "Light" }: TitleDescriptionProps) {
  const isDark = type === "Dark";
  const isLight = type === "Light";
  return (
    <div className={className || `${String.raw`content-stretch flex flex-col gap-[var(--spacing-stack-8x,8px)] items-start relative w-[343px] `}${isDark ? String.raw`text-[color:var(--content-neutral-white,white)]` : ""}`} id={isDark ? "node-10376_13982" : "node-10376_13979"}>
      {isLight && (
        <div className="flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] justify-center relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-2xl,24px)] w-full" data-node-id="10376:13980">
          <p className="leading-[var(--font-line-height-2xl,32px)]">{title}</p>
        </div>
      )}
      {isLight && description && (
        <div className="flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-full" data-node-id="10376:13981">
          <p className="leading-[var(--font-line-height-sm,20px)]">{descContent}</p>
        </div>
      )}
      {isDark && (
        <div className="flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] justify-center relative shrink-0 text-[length:var(--font-size-2xl,24px)] w-full" data-node-id="10376:13983">
          <p className="leading-[var(--font-line-height-2xl,32px)]">{title}</p>
        </div>
      )}
      {isDark && description && (
        <div className="flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center relative shrink-0 text-[length:var(--font-size-sm,14px)] w-full" data-node-id="10376:13984">
          <p className="leading-[var(--font-line-height-sm,20px)]">{descContent}</p>
        </div>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/4797-1123.json (node 4797:1123)
function KeyboardNumbers({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[6px] items-start pb-[76px] pl-[7.667px] pr-[7.67px] pt-[24px] relative rounded-bl-[62px] rounded-br-[62px] rounded-tl-[27px] rounded-tr-[27px] w-[402px]"} data-node-id="12841:424" data-name="Keyboard/Numbers">
      <div className="absolute inset-0 rounded-tl-[24px] rounded-tr-[24px]" data-node-id="12841:425" data-name="Background">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-tl-[24px] rounded-tr-[24px]">
          <div className="absolute bg-[rgba(212,212,212,0.74)] inset-0 mix-blend-luminosity rounded-tl-[24px] rounded-tr-[24px]" />
          <div className="absolute bg-[#1b1b1b] inset-0 mix-blend-plus-lighter rounded-tl-[24px] rounded-tr-[24px]" />
          <div className="absolute bg-[#e6e9ed] inset-0 rounded-tl-[24px] rounded-tr-[24px]" />
        </div>
      </div>
      <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-full" data-node-id="12841:426" data-name="Frame">
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[50px] items-center justify-center min-w-px pb-[4px] pt-[3px] relative rounded-[8.5px]" data-node-id="12841:427" data-name="Key">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8.5px]">
            <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[8.5px]" />
            <div className="absolute bg-[#333] inset-0 mix-blend-plus-lighter rounded-[8.5px]" />
          </div>
          <div className="[word-break:break-word] flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] justify-center leading-[0] relative shrink-0 text-[23px] text-[color:var(--labels-primary,black)] text-center whitespace-nowrap" data-node-id="I12841:427;106:59546">
            <p className="leading-[28px]">1</p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[50px] items-center justify-center min-w-px pb-[4px] pt-[3px] relative rounded-[8.5px]" data-node-id="12841:428" data-name="Key">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8.5px]">
            <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[8.5px]" />
            <div className="absolute bg-[#333] inset-0 mix-blend-plus-lighter rounded-[8.5px]" />
          </div>
          <div className="[word-break:break-word] flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] justify-center leading-[0] relative shrink-0 text-[23px] text-[color:var(--labels-primary,black)] text-center whitespace-nowrap" data-node-id="I12841:428;106:59546">
            <p className="leading-[28px]">2</p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[50px] items-center justify-center min-w-px pb-[4px] pt-[3px] relative rounded-[8.5px]" data-node-id="12841:429" data-name="Key">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8.5px]">
            <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[8.5px]" />
            <div className="absolute bg-[#333] inset-0 mix-blend-plus-lighter rounded-[8.5px]" />
          </div>
          <div className="[word-break:break-word] flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] justify-center leading-[0] relative shrink-0 text-[23px] text-[color:var(--labels-primary,black)] text-center whitespace-nowrap" data-node-id="I12841:429;106:59546">
            <p className="leading-[28px]">3</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-full" data-node-id="12841:430" data-name="Frame">
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[50px] items-center justify-center min-w-px pb-[4px] pt-[3px] relative rounded-[8.5px]" data-node-id="12841:431" data-name="Key">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8.5px]">
            <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[8.5px]" />
            <div className="absolute bg-[#333] inset-0 mix-blend-plus-lighter rounded-[8.5px]" />
          </div>
          <div className="[word-break:break-word] flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] justify-center leading-[0] relative shrink-0 text-[23px] text-[color:var(--labels-primary,black)] text-center whitespace-nowrap" data-node-id="I12841:431;106:59546">
            <p className="leading-[28px]">4</p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[50px] items-center justify-center min-w-px pb-[4px] pt-[3px] relative rounded-[8.5px]" data-node-id="12841:432" data-name="Key">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8.5px]">
            <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[8.5px]" />
            <div className="absolute bg-[#333] inset-0 mix-blend-plus-lighter rounded-[8.5px]" />
          </div>
          <div className="[word-break:break-word] flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] justify-center leading-[0] relative shrink-0 text-[23px] text-[color:var(--labels-primary,black)] text-center whitespace-nowrap" data-node-id="I12841:432;106:59546">
            <p className="leading-[28px]">5</p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[50px] items-center justify-center min-w-px pb-[4px] pt-[3px] relative rounded-[8.5px]" data-node-id="12841:433" data-name="Key">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8.5px]">
            <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[8.5px]" />
            <div className="absolute bg-[#333] inset-0 mix-blend-plus-lighter rounded-[8.5px]" />
          </div>
          <div className="[word-break:break-word] flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] justify-center leading-[0] relative shrink-0 text-[23px] text-[color:var(--labels-primary,black)] text-center whitespace-nowrap" data-node-id="I12841:433;106:59546">
            <p className="leading-[28px]">6</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-full" data-node-id="12841:434" data-name="Frame">
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[50px] items-center justify-center min-w-px pb-[4px] pt-[3px] relative rounded-[8.5px]" data-node-id="12841:435" data-name="Key">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8.5px]">
            <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[8.5px]" />
            <div className="absolute bg-[#333] inset-0 mix-blend-plus-lighter rounded-[8.5px]" />
          </div>
          <div className="[word-break:break-word] flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] justify-center leading-[0] relative shrink-0 text-[23px] text-[color:var(--labels-primary,black)] text-center whitespace-nowrap" data-node-id="I12841:435;106:59546">
            <p className="leading-[28px]">7</p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[50px] items-center justify-center min-w-px pb-[4px] pt-[3px] relative rounded-[8.5px]" data-node-id="12841:436" data-name="Key">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8.5px]">
            <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[8.5px]" />
            <div className="absolute bg-[#333] inset-0 mix-blend-plus-lighter rounded-[8.5px]" />
          </div>
          <div className="[word-break:break-word] flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] justify-center leading-[0] relative shrink-0 text-[23px] text-[color:var(--labels-primary,black)] text-center whitespace-nowrap" data-node-id="I12841:436;106:59546">
            <p className="leading-[28px]">8</p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[50px] items-center justify-center min-w-px pb-[4px] pt-[3px] relative rounded-[8.5px]" data-node-id="12841:437" data-name="Key">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8.5px]">
            <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[8.5px]" />
            <div className="absolute bg-[#333] inset-0 mix-blend-plus-lighter rounded-[8.5px]" />
          </div>
          <div className="[word-break:break-word] flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] justify-center leading-[0] relative shrink-0 text-[23px] text-[color:var(--labels-primary,black)] text-center whitespace-nowrap" data-node-id="I12841:437;106:59546">
            <p className="leading-[28px]">9</p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-full" data-node-id="12841:438" data-name="Frame">
        <div className="flex-[1_0_0] h-[50px] min-w-px relative" data-node-id="12841:439" data-name="Space" />
        <div className="flex-[1_0_0] h-[50px] min-w-px relative rounded-[8.5px]" data-node-id="12841:440" data-name="Key">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8.5px]">
            <div className="absolute bg-[rgba(255,255,255,0.3)] inset-0 rounded-[8.5px]" />
            <div className="absolute bg-[#333] inset-0 mix-blend-plus-lighter rounded-[8.5px]" />
          </div>
          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] h-[65px] justify-center leading-[0] left-1/2 text-[23px] text-[color:var(--labels-primary,black)] text-center top-1/2 w-[125px]" data-node-id="I12841:440;106:59728">
            <p className="leading-[28px]">0</p>
          </div>
        </div>
        <div className="flex-[1_0_0] h-[50px] min-w-px relative rounded-[8.5px]" data-node-id="12841:441" data-name="Key">
          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['SF_Compact:Regular'] font-[457.8999938964844] h-[65px] justify-center leading-[0] left-1/2 text-[23px] text-[color:var(--miscellaneous-keyboards-glyphs-primary,#595959)] text-center top-1/2 w-[125px]" data-node-id="I12841:441;5511:69837">
            <SFSymbol>{`Image(systemName: "delete.left")`}</SFSymbol>
          </div>
        </div>
      </div>
    </div>
  );
}

type KeyboardProps = {
  className?: string;
  showConfirm?: boolean;
  type?: "Nmbpad";
};

function Keyboard({ className, showConfirm = true, type = "Nmbpad" }: KeyboardProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[8px] items-end relative w-[375px]"} data-node-id="14221:31238">
      {showConfirm && (
        <div className="content-stretch flex gap-[10px] items-center justify-end px-[11px] relative shrink-0 w-full" data-node-id="14221:31403" data-name="Accessory Bar - Find">
          <div className="bg-[var(--bg-brand-strong,#3079ff)] border border-[#6ed7ff] border-solid content-stretch flex items-center justify-center p-[var(--spacing-12x,12px)] relative rounded-[100px] shrink-0" data-node-id="14221:31412" data-name="Buttons/ Button">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I14221:31412;12974:486" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I14221:31412;12974:486;9323:37959" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
              </div>
            </div>
          </div>
        </div>
      )}
      <KeyboardNumbers className="content-stretch flex flex-col gap-[6px] items-start pb-[76px] pl-[7.667px] pr-[7.67px] pt-[24px] relative rounded-bl-[62px] rounded-br-[62px] rounded-tl-[27px] rounded-tr-[27px] shrink-0 w-full" />
    </div>
  );
}

type TitleDescriptionProps = {
  className?: string;
  descContent?: string;
  description?: boolean;
  title?: string;
  type?: "Light";
};

function TitleDescription({ className, descContent = "Description text", description = true, title = "Title", type = "Light" }: TitleDescriptionProps) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-stack-8x,8px)] items-start leading-[0] relative w-[343px]"} data-node-id="10376:13979">
      <div className="flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] justify-center relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-2xl,24px)] w-full" data-node-id="10376:13980">
        <p className="leading-[var(--font-line-height-2xl,32px)]">{title}</p>
      </div>
      {description && (
        <div className="flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-full" data-node-id="10376:13981">
          <p className="leading-[var(--font-line-height-sm,20px)]">{descContent}</p>
        </div>
      )}
    </div>
  );
}

type HomeIndicatorProps = {
  className?: string;
  mode?: "Light";
};

function HomeIndicator({ className, mode = "Light" }: HomeIndicatorProps) {
  return (
    <div className={className || "h-[34px] relative w-[375px]"} data-node-id="21:22314">
      <div className="-translate-x-1/2 absolute bg-black bottom-[8px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="21:22315" data-name="Home Indicator" />
    </div>
  );
}

type BottomSheetProps = {
  className?: string;
  body?: React.ReactNode | null;
  button?: React.ReactNode | null;
  topNavigation?: React.ReactNode | null;
  type?: "No title" | "With title" | "buttons" | "Search bar" | "Keyboard";
};

export default function BottomSheet({ className, body = null, button = null, topNavigation = null, type = "No title" }: BottomSheetProps) {
  const isButtons = type === "buttons";
  const isKeyboard = type === "Keyboard";
  const isSearchBar = type === "Search bar";
  return (
    <div className={className || "bg-[var(--bg-neutral-white,white)] content-stretch flex flex-col items-center overflow-clip relative rounded-tl-[var(--radius-32x,32px)] rounded-tr-[var(--radius-32x,32px)]"} id={isKeyboard ? "node-12500_10949" : isButtons ? "node-4797_1148" : isSearchBar ? "node-4797_1211" : type === "With title" ? "node-4797_1182" : "node-4797_1119"}>
      <div className="content-stretch flex gap-[var(--spacing-12x,12px)] items-center pb-[var(--spacing-none,0px)] pt-[var(--spacing-16x,16px)] px-[var(--spacing-16x,16px)] relative shrink-0 w-[375px]" data-node-id="11766:12501" data-name="Top Navigation">
        {topNavigation || (
          <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center p-[10px] relative rounded-[32px] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0" data-node-id="11766:12502" data-name="Buttons/ Button Glass">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I11766:12502;12974:11127" data-name="Type=Line">
              <div className="absolute inset-[8.33%]" data-node-id="I11766:12502;12974:11127;9323:39688" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
              </div>
            </div>
          </div>
        )}
      </div>
      {["With title", "buttons", "Keyboard"].includes(type) && (
        <div className="content-stretch flex flex-col gap-[var(--spacing-24x,24px)] h-[293px] items-start pb-[var(--spacing-20x,20px)] pt-[var(--spacing-24x,24px)] px-[var(--spacing-20x,20px)] relative shrink-0 w-full" data-node-id="4797:1184" data-name="Body">
          {body || <TitleDescription className="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-stack-8x,8px)] items-start leading-[0] relative shrink-0 w-full" />}
        </div>
      )}
      {type === "No title" && (
        <div className="h-[293px] relative shrink-0 w-full" data-node-id="4797:752" data-name="Body">
          {body}
        </div>
      )}
      {["No title", "With title"].includes(type) && <HomeIndicator className="h-[34px] relative shrink-0 w-[375px]" />}
      {isSearchBar && (
        <>
          <div className="content-stretch flex flex-col gap-[var(--spacing-24x,24px)] h-[293px] items-start pb-[var(--spacing-20x,20px)] pt-[var(--spacing-24x,24px)] px-[var(--spacing-20x,20px)] relative shrink-0 w-full" data-node-id="4797:1213" data-name="Body">
            {body || (
              <div className="content-stretch flex flex-col gap-[var(--spacing-16x,16px)] items-start relative shrink-0 w-full" data-node-id="12842:265" data-name="Stack">
                <TitleDescription className="content-stretch flex flex-col gap-[var(--spacing-stack-8x,8px)] items-start relative shrink-0 w-full" description={false} />
                <div className="content-stretch flex flex-col gap-[var(--spacing-stack-4x,4px)] items-start relative shrink-0 w-full" data-node-id="4797:1246" data-name="Inputs/Search input">
                  <div className="bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-medium,#e0e0e0)] border-solid content-stretch flex gap-[var(--spacing-4x,4px)] items-center p-[var(--spacing-12x,12px)] relative rounded-[var(--radius-full,999px)] shrink-0 w-full" data-node-id="I4797:1246;3254:3399" data-name="Input">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--spacing-8x,8px)] items-center min-w-px relative" data-node-id="I4797:1246;3254:3400" data-name="Content">
                      <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I4797:1246;3254:3401" data-name="Type=Line">
                        <div className="absolute inset-[8.33%]" data-node-id="I4797:1246;3254:3401;9323:39087" data-name="Live area">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="I4797:1246;3254:3402" data-name="Inputs/Input type">
                        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-light,#9aa0a5)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="I4797:1246;3254:3402;1:1434">
                          Search
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <HomeIndicator className="h-[34px] relative shrink-0 w-[375px]" />
        </>
      )}
      {isButtons && (
        <div className="content-stretch flex flex-col gap-[var(--spacing-stack-none,0px)] items-start relative shrink-0" data-node-id="4797:1051" data-name="Button">
          <div className="content-stretch flex flex-col gap-[var(--spacing-16x,16px)] items-start p-[var(--spacing-16x,16px)] relative shrink-0 w-full" data-node-id="4797:1052" data-name="Button">
            {button || (
              <>
                <div className="bg-[var(--bg-brand-strong,#3079ff)] border border-[#6ed7ff] border-solid content-stretch flex gap-[var(--4x,4px)] items-center justify-center px-[var(--spacing-24x,24px)] py-[var(--spacing-12x,12px)] relative rounded-[100px] shrink-0 w-full" data-node-id="4797:1066" data-name="Buttons/ Button">
                  <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="I4797:1066;4:3575">
                    Label
                  </p>
                </div>
                <div className="bg-[var(--bg-brand-medium,#eaf1ff)] border border-[#c6d9ff] border-solid content-stretch flex gap-[var(--spacing-inline-4x,4px)] items-center justify-center px-[var(--spacing-24x,24px)] py-[var(--spacing-12x,12px)] relative rounded-[var(--radius-rounded-pill,999px)] shrink-0 w-full" data-node-id="4797:1053" data-name="Buttons/ Button">
                  <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-brand-default,#3079ff)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="I4797:1053;4:3583">
               
// ...truncated
