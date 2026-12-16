// Source: docsite/source/live-contexts/11498-1041.json (node 11498:1041)
type TabProps = {
  className?: string;
  selected?: boolean;
};

export default function Tab({ className, selected = false }: TabProps) {
  const isNotSelected = !selected;
  const isSelected = selected;
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--spacing-4x,4px)] items-center justify-center p-[var(--spacing-8x,8px)] relative w-[72px]"} id={isSelected ? "node-11498_1050" : "node-11498_1042"}>
      <div className={`absolute rounded-[100px] ${isSelected ? "border border-solid border-white inset-[0_0.38px_0_-0.38px]" : "inset-0"}`} id={isSelected ? "node-11498_1051" : "node-11498_1043"} style={isSelected ? { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 72 56' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-3.2546e-7 5.05 -6.4929 -4.1039e-7 36.375 28)'><stop stop-color='rgba(31,126,249,1)' offset='0'/><stop stop-color='rgba(53,138,250,1)' offset='0.125'/><stop stop-color='rgba(75,150,250,1)' offset='0.25'/><stop stop-color='rgba(118,174,251,1)' offset='0.5'/><stop stop-color='rgba(162,198,252,1)' offset='0.75'/><stop stop-color='rgba(206,222,253,1)' offset='1'/></radialGradient></defs></svg>\")" } : undefined} data-name="Selection" />
      {isNotSelected && (
        <>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="11498:1044" data-name="VNPT">
            <div className="absolute inset-[10%]" data-node-id="I11498:1044;9323:39568">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup39381} />
            </div>
          </div>
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--12x,12px)] min-w-full relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-xxs,10px)] text-center w-[min-content]" data-node-id="11498:1045">
            My VNPT
          </p>
        </>
      )}
      {isSelected && (
        <>
          <div className="absolute inset-0 rounded-[100px]" data-node-id="11498:1052" data-name="Selection" />
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="11498:1053" data-name="VNPT">
            <div className="absolute inset-[10%]" data-node-id="I11498:1053;9323:39568">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup39382} />
            </div>
          </div>
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--12x,12px)] min-w-full relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-xxs,10px)] text-center w-[min-content]" data-node-id="11498:1054">
            My VNPT
          </p>
        </>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/16793-14864.json (node 16793:14864)
type QuickActionsProps = {
  className?: string;
  state?: "03" | "01" | "02" | "04";
};

export default function QuickActions({ className, state = "01" }: QuickActionsProps) {
  const is02 = state === "02";
  const is03 = state === "03";
  const is04 = state === "04";
  return (
    <div className={className || "bg-[var(--transparent-white-white-40,rgba(255,255,255,0.4))] border border-[#4788ff] border-solid content-stretch flex items-center justify-center p-[var(--spacing-4x,4px)] relative rounded-[var(--radius-pill-circle,64px)] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] size-[64px]"} id={is04 ? "node-16793_14891" : is03 ? "node-16793_14863" : is02 ? "node-16793_14862" : "node-16793_14805"}>
      <div className="overflow-clip relative rounded-[var(--radius-full,999px)] shrink-0 size-[56px]" id={is04 ? "node-16793_14893" : is03 ? "node-16793_14836" : is02 ? "node-16793_14843" : "node-16793_14778"} data-name="Wrap">
        <div className={`absolute content-stretch flex flex-col gap-[var(--spacing-8x,8px)] items-start left-[8px] overflow-clip w-[40px] ${is04 ? "bottom-[8px]" : is03 ? "bottom-[-40px]" : is02 ? "-translate-y-1/2 top-[calc(50%+24px)]" : "top-[8px]"}`} id={is04 ? "node-16793_14894" : is03 ? "node-16793_14837" : is02 ? "node-16793_14844" : "node-16793_14779"} data-name="List icon">
          <div className="content-stretch flex flex-col h-[40px] items-center justify-center overflow-clip p-[var(--spacing-2x,1.667px)] relative shrink-0 w-full" id={is04 ? "node-16793_14895" : is03 ? "node-16793_14838" : is02 ? "node-16793_14845" : "node-16793_14780"} data-name="Icon/ Utilities">
            <div className="aspect-[44/44] overflow-clip relative shrink-0 w-full" id={is04 ? "node-I16793_14895-13051_24857" : is03 ? "node-I16793_14838-13051_24857" : is02 ? "node-I16793_14845-13051_24857" : "node-I16793_14780-13051_24857"} data-name="Display area">
              <div className="-translate-x-1/2 absolute aspect-[42/42] bottom-[2.27%] left-1/2 top-[2.27%]" id={is04 ? "node-I16793_14895-13051_24858" : is03 ? "node-I16793_14838-13051_24858" : is02 ? "node-I16793_14845-13051_24858" : "node-I16793_14780-13051_24858"} data-name="Icon 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[107.39%] left-[16.97%] max-w-none top-[0.39%] w-[77.69%]" src={imgIcon1} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[40px] items-center justify-center overflow-clip p-[var(--spacing-2x,1.667px)] relative shrink-0 w-full" id={is04 ? "node-16793_14896" : is03 ? "node-16793_14839" : is02 ? "node-16793_14846" : "node-16793_14781"} data-name="Icon/ Utilities">
            <div className="aspect-[44/44] overflow-clip relative shrink-0 w-full" id={is04 ? "node-I16793_14896-13051_24866" : is03 ? "node-I16793_14839-13051_24866" : is02 ? "node-I16793_14846-13051_24866" : "node-I16793_14781-13051_24866"} data-name="Display area">
              <div className="-translate-x-1/2 absolute aspect-[48/42] bottom-0 left-[calc(50%+0.83px)] top-[4.55%]" id={is04 ? "node-I16793_14896-13051_24867" : is03 ? "node-I16793_14839-13051_24867" : is02 ? "node-I16793_14846-13051_24867" : "node-I16793_14781-13051_24867"} data-name="image 25206">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-full left-[6.42%] max-w-none top-0 w-[87.15%]" src={imgImage25206} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[40px] items-center justify-center overflow-clip p-[1.667px] relative shrink-0 w-full" id={is04 ? "node-16851_47664" : is03 ? "node-16851_47653" : is02 ? "node-16851_47642" : "node-16851_47521"} data-name="Icon/ Utilities">
            <div className="relative shrink-0 size-[40px]" id={is04 ? "node-16851_47672" : is03 ? "node-16851_47661" : is02 ? "node-16851_47650" : "node-16851_47629"} data-name="image 25229">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage25229} />
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[40px] items-center justify-center overflow-clip p-[var(--spacing-2x,1.667px)] relative shrink-0 w-full" id={is04 ? "node-16793_14898" : is03 ? "node-16793_14871" : is02 ? "node-16793_14868" : "node-16793_14865"} data-name="Icon/ Utilities">
            <div className="aspect-[44/44] overflow-clip relative shrink-0 w-full" id={is04 ? "node-I16793_14898-13051_24857" : is03 ? "node-I16793_14871-13051_24857" : is02 ? "node-I16793_14868-13051_24857" : "node-I16793_14865-13051_24857"} data-name="Display area">
              <div className="-translate-x-1/2 absolute aspect-[42/42] bottom-[2.27%] left-1/2 top-[2.27%]" id={is04 ? "node-I16793_14898-13051_24858" : is03 ? "node-I16793_14871-13051_24858" : is02 ? "node-I16793_14868-13051_24858" : "node-I16793_14865-13051_24858"} data-name="Icon 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[107.39%] left-[16.97%] max-w-none top-[0.39%] w-[77.69%]" src={imgIcon1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Source: docsite/source/live-contexts/13466-16727.json (node 13466:16727)
type QuickActionsProps = {
  className?: string;
  state?: "01";
};

function QuickActions({ className, state = "01" }: QuickActionsProps) {
  return (
    <div className={className || "bg-[var(--transparent-white-white-40,rgba(255,255,255,0.4))] border border-[#4788ff] border-solid content-stretch flex items-center justify-center p-[var(--spacing-4x,4px)] relative rounded-[var(--radius-pill-circle,64px)] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] size-[64px]"} data-node-id="16793:14805">
      <div className="overflow-clip relative rounded-[var(--radius-full,999px)] shrink-0 size-[56px]" data-node-id="16793:14778" data-name="Wrap">
        <div className="absolute content-stretch flex flex-col gap-[var(--spacing-8x,8px)] items-start left-[8px] overflow-clip top-[8px] w-[40px]" data-node-id="16793:14779" data-name="List icon">
          <div className="content-stretch flex flex-col h-[40px] items-center justify-center overflow-clip p-[var(--spacing-2x,1.667px)] relative shrink-0 w-full" data-node-id="16793:14780" data-name="Icon/ Utilities">
            <div className="aspect-[44/44] overflow-clip relative shrink-0 w-full" data-node-id="I16793:14780;13051:24857" data-name="Display area">
              <div className="-translate-x-1/2 absolute aspect-[42/42] bottom-[2.27%] left-1/2 top-[2.27%]" data-node-id="I16793:14780;13051:24858" data-name="Icon 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[107.39%] left-[16.97%] max-w-none top-[0.39%] w-[77.69%]" src={imgIcon1} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[40px] items-center justify-center overflow-clip p-[var(--spacing-2x,1.667px)] relative shrink-0 w-full" data-node-id="16793:14781" data-name="Icon/ Utilities">
            <div className="aspect-[44/44] overflow-clip relative shrink-0 w-full" data-node-id="I16793:14781;13051:24866" data-name="Display area">
              <div className="-translate-x-1/2 absolute aspect-[48/42] bottom-0 left-[calc(50%+0.83px)] top-[4.55%]" data-node-id="I16793:14781;13051:24867" data-name="image 25206">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-full left-[6.42%] max-w-none top-0 w-[87.15%]" src={imgImage25206} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[40px] items-center justify-center overflow-clip p-[1.667px] relative shrink-0 w-full" data-node-id="16851:47521" data-name="Icon/ Utilities">
            <div className="relative shrink-0 size-[40px]" data-node-id="16851:47629" data-name="image 25229">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage25229} />
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[40px] items-center justify-center overflow-clip p-[var(--spacing-2x,1.667px)] relative shrink-0 w-full" data-node-id="16793:14865" data-name="Icon/ Utilities">
            <div className="aspect-[44/44] overflow-clip relative shrink-0 w-full" data-node-id="I16793:14865;13051:24857" data-name="Display area">
              <div className="-translate-x-1/2 absolute aspect-[42/42] bottom-[2.27%] left-1/2 top-[2.27%]" data-node-id="I16793:14865;13051:24858" data-name="Icon 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[107.39%] left-[16.97%] max-w-none top-[0.39%] w-[77.69%]" src={imgIcon1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type MenuBarWithoutGlassProps = {
  className?: string;
  state?: "Login" | "Prelogin";
};

export default function MenuBarWithoutGlass({ className, state = "Login" }: MenuBarWithoutGlassProps) {
  const isPrelogin = state === "Prelogin";
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[375px]"} id={isPrelogin ? "node-13466_16750" : "node-13466_16728"} style={{ backgroundImage: "linear-gradient(0.6009744460466919deg, rgb(231, 245, 254) 21.96%, rgba(231, 245, 254, 0) 97.663%)" }}>
      <div className={`content-stretch drop-shadow-[0px_4px_16px_rgba(10,13,18,0.08)] flex gap-[var(--spacing-8x,8px)] items-start justify-center py-[var(--spacing-none,0px)] relative shrink-0 w-full ${isPrelogin ? "px-[var(--spacing-16x,16px)]" : "px-[var(--spacing-12x,12px)]"}`} id={isPrelogin ? "node-13466_16751" : "node-13466_16729"} data-name="_Menu stack">
        <div className={`${String.raw`backdrop-blur-[8px] bg-[var(--white-alpha-8,rgba(255,255,255,0.8))] border border-[rgba(255,255,255,0.8)] border-solid content-stretch flex flex-[1_0_0] items-center min-w-px p-[var(--spacing-4x,4px)] relative rounded-[var(--radius-pill-circle,64px)] self-stretch `}${isPrelogin ? "" : "justify-between"}`} id={isPrelogin ? "node-I13466_16751-11498_1032" : "node-I13466_16729-11498_1032"} data-name="Tab Bar Buttons">
          <div className={`content-stretch flex flex-col gap-[var(--spacing-4x,4px)] items-center justify-center p-[var(--spacing-8x,8px)] relative ${isPrelogin ? "flex-[1_0_0] min-w-px mr-[-8px]" : "mr-[-5.667px] shrink-0 w-[72px]"}`} id={isPrelogin ? "node-I13466_16751-11498_1034" : "node-I13466_16729-11498_1034"} data-name="_Tab">
            <div className="absolute border border-solid border-white inset-[0_0.38px_0_-0.38px] rounded-[100px]" id={isPrelogin ? "node-I13466_16751-11498_1034-11498_1051" : "node-I13466_16729-11498_1034-11498_1051"} style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 72 56' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-3.2546e-7 5.05 -6.4929 -4.1039e-7 36.375 28)'><stop stop-color='rgba(31,126,249,1)' offset='0'/><stop stop-color='rgba(53,138,250,1)' offset='0.125'/><stop stop-color='rgba(75,150,250,1)' offset='0.25'/><stop stop-color='rgba(118,174,251,1)' offset='0.5'/><stop stop-color='rgba(162,198,252,1)' offset='0.75'/><stop stop-color='rgba(206,222,253,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Selection" />
            <div className="absolute inset-0 rounded-[100px]" id={isPrelogin ? "node-I13466_16751-11498_1034-11498_1052" : "node-I13466_16729-11498_1034-11498_1052"} data-name="Selection" />
            <div className="overflow-clip relative shrink-0 size-[24px]" id={isPrelogin ? "node-I13466_16751-11498_1034-11498_1053" : "node-I13466_16729-11498_1034-11498_1053"} data-name="VNPT">
              <div className="absolute inset-[10%]" id={isPrelogin ? "node-I13466_16751-11498_1034-11498_1053-9323_39568" : "node-I13466_16729-11498_1034-11498_1053-9323_39568"}>
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup39381} />
              </div>
            </div>
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--12x,12px)] min-w-full relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-xxs,10px)] text-center w-[min-content]" id={isPrelogin ? "node-I13466_16751-11498_1034-11498_1054" : "node-I13466_16729-11498_1034-11498_1054"}>
              Trang chủ
            </p>
          </div>
          <div className={`content-stretch flex flex-col gap-[var(--spacing-4x,4px)] items-center justify-center p-[var(--spacing-8x,8px)] relative ${isPrelogin ? "flex-[1_0_0] min-w-px mr-[-8px]" : "mr-[-5.667px] shrink-0 w-[72px]"}`} id={isPrelogin ? "node-I13466_16751-11498_1035" : "node-I13466_16729-11498_1035"} data-name="_Tab">
            <div className="absolute inset-0 rounded-[100px]" id={isPrelogin ? "node-I13466_16751-11498_1035-11498_1043" : "node-I13466_16729-11498_1035-11498_1043"} data-name="Selection" />
            <div className="overflow-clip relative shrink-0 size-[24px]" id={isPrelogin ? "node-I13466_16751-11498_1035-11498_1044" : "node-I13466_16729-11498_1035-11498_1044"} data-name="Grid-tilted-right">
              <div className="absolute inset-[8.33%]" id={isPrelogin ? "node-I13466_16751-11498_1035-11498_1044-9323_38437" : "node-I13466_16729-11498_1035-11498_1044-9323_38437"} data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
              </div>
            </div>
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--12x,12px)] min-w-full relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-xxs,10px)] text-center w-[min-content]" id={isPrelogin ? "node-I13466_16751-11498_1035-11498_1045" : "node-I13466_16729-11498_1035-11498_1045"}>
              Tiện ích
            </p>
          </div>
          <div className={`content-stretch flex flex-col gap-[var(--spacing-4x,4px)] items-center justify-center p-[var(--spacing-8x,8px)] relative ${isPrelogin ? "flex-[1_0_0] min-w-px mr-[-8px]" : "mr-[-5.667px] shrink-0 w-[72px]"}`} id={isPrelogin ? "node-I13466_16751-11498_1036" : "node-I13466_16729-11498_1036"} data-name="_Tab">
            <div className="absolute inset-0 rounded-[100px]" id={isPrelogin ? "node-I13466_16751-11498_1036-11498_1043" : "node-I13466_16729-11498_1036-11498_1043"} data-name="Selection" />
            <div className="overflow-clip relative shrink-0 size-[24px]" id={isPrelogin ? "node-I13466_16751-11498_1036-11498_1044" : "node-I13466_16729-11498_1036-11498_1044"} data-name="Shopping-cart">
              <div className="absolute inset-[8.33%]" id={isPrelogin ? "node-I13466_16751-11498_1036-11498_1044-9323_39244" : "node-I13466_16729-11498_1036-11498_1044-9323_39244"} data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
              </div>
            </div>
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--12x,12px)] min-w-full relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-xxs,10px)] text-center w-[min-content]" id={isPrelogin ? "node-I13466_16751-11498_1036-11498_1045" : "node-I13466_16729-11498_1036-11498_1045"}>
              VNPT Shop
            </p>
          </div>
          <div className={`content-stretch flex flex-col gap-[var(--spacing-4x,4px)] items-center justify-center p-[var(--spacing-8x,8px)] relative ${isPrelogin ? "flex-[1_0_0] min-w-px" : "shrink-0 w-[72px]"}`} id={isPrelogin ? "node-I13466_16751-11498_1037" : "node-I13466_16729-11498_1037"} data-name="_Tab">
            <div className="absolute inset-0 rounded-[100px]" id={isPrelogin ? "node-I13466_16751-11498_1037-11498_1043" : "node-I13466_16729-11498_1037-11498_1043"} data-name="Selection" />
            <div className="overflow-clip relative shrink-0 size-[24px]" id={isPrelogin ? "node-I13466_16751-11498_1037-11498_1044" : "node-I13466_16729-11498_1037-11498_1044"} data-name="Medal">
              <div className="absolute inset-[8.33%]" id={isPrelogin ? "node-I13466_16751-11498_1037-11498_1044-9323_39104" : "node-I13466_16729-11498_1037-11498_1044-9323_39104"} data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
              </div>
            </div>
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--12x,12px)] min-w-full relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-xxs,10px)] text-center w-[min-content]" id={isPrelogin ? "node-I13466_16751-11498_1037-11498_1045" : "node-I13466_16729-11498_1037-11498_1045"}>
              Ưu đãi
            </p>
          </div>
        </div>
        <QuickActions className="bg-[var(--transparent-white-white-40,rgba(255,255,255,0.4))] border border-[#4788ff] border-solid content-stretch flex items-center justify-center p-[var(--spacing-4x,4px)] relative rounded-[var(--radius-pill-circle,64px)] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0 size-[64px]" />
      </div>
      <div className="h-[16px] opacity-0 overflow-clip relative shrink-0 w-full" id={isPrelogin ? "node-13466_16752" : "node-13466_16730"} data-name="IOS Indicator">
        <div className="-translate-x-1/2 absolute bottom-[8px] h-[5px] left-[calc(50%-0.5px)] w-[134px]" id={isPrelogin ? "node-I13466_16752-36_606" : "node-I13466_16730-36_606"} data-name="Bar">
          <div className="absolute bg-black inset-0 rounded-[10px]" id={isPrelogin ? "node-I13466_16752-36_607" : "node-I13466_16730-36_607"} data-name="Base" />
        </div>
      </div>
    </div>
  );
}

// Source: docsite/source/live-contexts/12200-194.json (node 12200:194)
type QuickActionsProps = {
  className?: string;
  state?: "01";
};

function QuickActions({ className, state = "01" }: QuickActionsProps) {
  return (
    <div className={className || "bg-[var(--transparent-white-white-40,rgba(255,255,255,0.4))] border border-[#4788ff] border-solid content-stretch flex items-center justify-center p-[var(--spacing-4x,4px)] relative rounded-[var(--radius-pill-circle,64px)] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] size-[64px]"} data-node-id="16793:14805">
      <div className="overflow-clip relative rounded-[var(--radius-full,999px)] shrink-0 size-[56px]" data-node-id="16793:14778" data-name="Wrap">
        <div className="absolute content-stretch flex flex-col gap-[var(--spacing-8x,8px)] items-start left-[8px] overflow-clip top-[8px] w-[40px]" data-node-id="16793:14779" data-name="List icon">
          <div className="content-stretch flex flex-col h-[40px] items-center justify-center overflow-clip p-[var(--spacing-2x,1.667px)] relative shrink-0 w-full" data-node-id="16793:14780" data-name="Icon/ Utilities">
            <div className="aspect-[44/44] overflow-clip relative shrink-0 w-full" data-node-id="I16793:14780;13051:24857" data-name="Display area">
              <div className="-translate-x-1/2 absolute aspect-[42/42] bottom-[2.27%] left-1/2 top-[2.27%]" data-node-id="I16793:14780;13051:24858" data-name="Icon 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[107.39%] left-[16.97%] max-w-none top-[0.39%] w-[77.69%]" src={imgIcon1} />
                </div>
              </div>
            </div>
          </div>
          <div 
// ...truncated
