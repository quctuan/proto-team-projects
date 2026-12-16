// Source: docsite/source/live-contexts/15551-812.json (node 15551:812)
type IconUtilitiesProps = {
  className?: string;
  type?: "Telco Bill";
};

function IconUtilities({ className, type = "Telco Bill" }: IconUtilitiesProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-center justify-center overflow-clip p-[var(--spacing-2x,2px)] relative size-[48px]"} data-node-id="13051:24910">
      <div className="aspect-[44/44] overflow-clip relative shrink-0 w-full" data-node-id="13051:24911" data-name="Display area">
        <div className="-translate-x-1/2 absolute aspect-[49/45] bottom-[-4.55%] left-[calc(50%-0.88px)] top-[2.27%]" data-node-id="13051:24912" data-name="image 25225">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-full left-[4.93%] max-w-none top-0 w-[100.83%]" src={imgImage25225} />
          </div>
        </div>
      </div>
    </div>
  );
}

type DotProps = {
  className?: string;
  state?: boolean;
};

function Dot({ className, state = true }: DotProps) {
  const isState = state;
  return <div className={className || `overflow-clip relative rounded-[12px] size-[6px] ${isState ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : String.raw`bg-[var(--bg-neutral-disabled,#e0e0e0)]`}`} id={isState ? "node-8097_6508" : "node-8097_6509"} />;
}

type TimeProps = {
  className?: string;
  mode?: "Light";
  type?: "Default";
};

function Time({ className, mode = "Light", type = "Default" }: TimeProps) {
  return (
    <div className={className || "h-[21px] relative w-[54px]"} data-node-id="1:90">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgModeLightTypeDefault} />
    </div>
  );
}

type IPhoneXOrNewerProps = {
  className?: string;
  mode?: "Light";
  type?: "Default";
};

function IPhoneXOrNewer({ className, mode = "Light", type = "Default" }: IPhoneXOrNewerProps) {
  return (
    <div className={className || "h-[44px] overflow-clip relative w-[375px]"} data-node-id="1:43">
      <div className="absolute h-[11.336px] right-[14.67px] top-[17.33px] w-[66.661px]" data-node-id="1:49" data-name="Right Side">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRightSide} />
      </div>
      <div className="absolute contents left-[21px] top-[12px]" data-node-id="1:65" data-name="Left Side">
        <Time className="absolute h-[21px] left-[21px] top-[12px] w-[54px]" />
      </div>
    </div>
  );
}

type ToggleProps = {
  className?: string;
  type?: boolean;
};

function Toggle({ className, type = false }: ToggleProps) {
  const isType = type;
  return (
    <div className={className || "h-[32px] overflow-clip relative rounded-[16px] w-[52px]"} id={isType ? "node-4_3493" : "node-4_3490"}>
      <div className={`absolute inset-0 ${isType ? String.raw`bg-[var(--bg-brand-strong,#3079ff)] rounded-[var(--radius-full,999px)]` : String.raw`bg-[var(--bg-neutral-medium,#ededed)] rounded-[16px]`}`} id={isType ? "node-4_3494" : "node-4_3491"} data-name="Track" />
      <div className={`absolute bg-gradient-to-b border border-[rgba(255,255,255,0.8)] border-solid from-[48.148%] from-white rounded-[16px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.07)] to-[#f0f0f0] to-[92.593%] ${isType ? "inset-[6.45%_3.92%_6.45%_43.14%]" : "inset-[6.45%_43.14%_6.45%_3.92%]"}`} id={isType ? "node-4_3495" : "node-4_3492"} data-name="Knob" />
    </div>
  );
}

type FileProps = {
  className?: string;
  type?: "Line";
};

function File({ className, type = "Line" }: FileProps) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="9323:38392">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypeLine} />
    </div>
  );
}

type ArrowCurveUpRightProps = {
  className?: string;
  type?: "Line";
};

function ArrowCurveUpRight({ className, type = "Line" }: ArrowCurveUpRightProps) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-node-id="9323:37415">
      <div className="absolute inset-[8.33%]" data-node-id="9323:37416" data-name="Live area">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
      </div>
    </div>
  );
}

type CameraProps = {
  className?: string;
  type?: "Line";
};

function Camera({ className, type = "Line" }: CameraProps) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="9323:38179">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypeLine1} />
    </div>
  );
}

type BellProps = {
  className?: string;
  type?: "Line";
};

function Bell({ className, type = "Line" }: BellProps) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-node-id="9323:37634">
      <div className="absolute inset-[8.33%]" data-node-id="9323:37635" data-name="Live area">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
      </div>
    </div>
  );
}

type LocationPinProps = {
  className?: string;
  type?: "Line";
};

function LocationPin({ className, type = "Line" }: LocationPinProps) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-node-id="9323:38598">
      <div className="absolute inset-[8.33%]" data-node-id="9323:38599" data-name="Live area">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
      </div>
    </div>
  );
}

type PictureProps = {
  className?: string;
  type?: "Line";
};

function Picture({ className, type = "Line" }: PictureProps) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-node-id="9323:38932">
      <div className="absolute inset-[8.33%]" data-node-id="9323:38933" data-name="Live area">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
      </div>
    </div>
  );
}

type EnvelopeProps = {
  className?: string;
  type?: "Line";
};

function Envelope({ className, type = "Line" }: EnvelopeProps) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-node-id="9323:38320">
      <div className="absolute inset-[8.33%]" data-node-id="9323:38321" data-name="Live area">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea4} />
      </div>
    </div>
  );
}

type BookPersonProps = {
  className?: string;
  type?: "Line";
};

function BookPerson({ className, type = "Line" }: BookPersonProps) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-node-id="9323:37648">
      <div className="absolute inset-[8.33%]" data-node-id="9323:37649" data-name="Live area">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea5} />
      </div>
    </div>
  );
}

type MiniAppUltilitiesProps = {
  className?: string;
  children?: React.ReactNode | null;
  rated?: boolean;
  showSnackbar?: boolean;
  type?: "Quản lý quyền" | "Rating" | "Shorcut 01" | "Shorcut 02" | "Shorcut 03" | "Shorcut 04" | "Shorcut 05";
  unrate?: boolean;
};

export default function MiniAppUltilities({ className, children = null, rated = false, showSnackbar = false, type = "Quản lý quyền", unrate = true }: MiniAppUltilitiesProps) {
  const isQunLyQuyn = type === "Quản lý quyền";
  const isRating = type === "Rating";
  const isShorcut01 = type === "Shorcut 01";
  const isShorcut01OrShorcut02OrShorcut03OrShorcut04OrShorcut05 = ["Shorcut 01", "Shorcut 02", "Shorcut 03", "Shorcut 04", "Shorcut 05"].includes(type);
  const isShorcut02 = type === "Shorcut 02";
  const isShorcut02OrShorcut03OrShorcut04OrShorcut05 = ["Shorcut 02", "Shorcut 03", "Shorcut 04", "Shorcut 05"].includes(type);
  const isShorcut02OrShorcut04OrShorcut05 = ["Shorcut 02", "Shorcut 04", "Shorcut 05"].includes(type);
  const isShorcut03 = type === "Shorcut 03";
  const isShorcut04 = type === "Shorcut 04";
  const isShorcut05 = type === "Shorcut 05";
  return (
    <div className={className || `content-stretch flex relative w-[375px] ${isRating ? "gap-[var(--spacing-8x,8px)] h-[812px] items-end justify-center p-[var(--spacing-8x,8px)]" : isShorcut01OrShorcut02OrShorcut03OrShorcut04OrShorcut05 ? "flex-col h-[812px] items-start overflow-clip" : String.raw`bg-[var(--bg-neutral-white,white)] flex-col items-start overflow-clip`}`} id={isRating ? "node-15561_11248" : isShorcut05 ? "node-15561_3722" : isShorcut04 ? "node-15561_3158" : isShorcut03 ? "node-15561_1843" : isShorcut02 ? "node-15561_1429" : isShorcut01 ? "node-15551_3009" : "node-15543_4862"} style={isShorcut01OrShorcut02OrShorcut03OrShorcut04OrShorcut05 ? { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 375 812' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-11.05 50.388 -35.28 -10.463 274 -90)'><stop stop-color='rgba(226,241,251,1)' offset='0.045766'/><stop stop-color='rgba(242,248,253,1)' offset='0.33916'/><stop stop-color='rgba(239,246,250,1)' offset='1'/></radialGradient></defs></svg>\")" } : undefined}>
      {["Quản lý quyền", "Shorcut 01", "Shorcut 02", "Shorcut 03", "Shorcut 04", "Shorcut 05"].includes(type) && <IPhoneXOrNewer className="h-[44px] overflow-clip relative shrink-0 w-full" />}
      {isShorcut01OrShorcut02OrShorcut03OrShorcut04OrShorcut05 && (
        <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-between min-h-px pb-[var(--spacing-24x,24px)] pt-[var(--spacing-16x,16px)] px-[var(--spacing-16x,16px)] relative w-full" id={isShorcut05 ? "node-15561_3724" : isShorcut04 ? "node-15561_3160" : isShorcut03 ? "node-15561_1845" : isShorcut02 ? "node-15561_1431" : "node-15551_3012"} data-name="Main content">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-stack-8x,8px)] items-start leading-[0] relative shrink-0 text-center w-[343px]" id={isShorcut05 ? "node-15561_3725" : isShorcut04 ? "node-15561_3161" : isShorcut03 ? "node-15561_1846" : isShorcut02 ? "node-15561_1432" : "node-15561_1307"} data-name="Title & Description">
            <div className="flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-full" id={isShorcut05 ? "node-15561_3726" : isShorcut04 ? "node-15561_3162" : isShorcut03 ? "node-15561_1847" : isShorcut02 ? "node-15561_1433" : "node-15561_1309"}>
              <p className="leading-[var(--font-line-height-sm,20px)]">Tạo lối tắt cho ứng dụng</p>
            </div>
            <div className="flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] justify-center relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-2xl,24px)] w-full" id={isShorcut05 ? "node-15561_3727" : isShorcut04 ? "node-15561_3163" : isShorcut03 ? "node-15561_1848" : isShorcut02 ? "node-15561_1434" : "node-15561_1308"}>
              <p className="leading-[var(--font-line-height-2xl,32px)]">
                Thêm ứng dụng vào
                <br aria-hidden />
                màn hình chính thiết bị
              </p>
            </div>
          </div>
          {isShorcut02OrShorcut03OrShorcut04OrShorcut05 && (
            <>
              <div className="content-stretch flex gap-[8px] h-[390px] items-center justify-center relative shrink-0 w-[375px]" id={isShorcut05 ? "node-15561_3728" : isShorcut04 ? "node-15561_3164" : isShorcut03 ? "node-15561_1849" : "node-15561_1591"} data-name="Image">
                <div className="h-[374px] overflow-clip relative shrink-0 w-[183.794px]" id={isShorcut05 ? "node-15561_3729" : isShorcut04 ? "node-15561_3165" : isShorcut03 ? "node-15561_1850" : "node-15561_1592"} data-name="iPhone">
                  <div className="absolute h-[519.666px] left-[-254.67px] top-[-73.01px] w-[692.888px]" id={isShorcut05 ? "node-15561_3730" : isShorcut04 ? "node-15561_3166" : isShorcut03 ? "node-15561_1851" : "node-15561_1593"} data-name="Body">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBody} />
                  </div>
                  <div className="absolute contents left-[-254.67px] top-[-73.01px]" id={isShorcut05 ? "node-15561_3731" : isShorcut04 ? "node-15561_3167" : isShorcut03 ? "node-15561_1852" : "node-15561_1594"} data-name="Screen">
                    <div className="absolute h-[360.992px] left-[8.63px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-263.301px_-79.337px] mask-size-[692.888px_519.666px] top-[6.33px] w-[166.286px]" id={isShorcut05 ? "node-15561_3733" : isShorcut04 ? "node-15561_3169" : isShorcut03 ? "node-15561_1854" : "node-15561_1596"} style={{ maskImage: `url("${imgImage}")` }} data-name="image">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" height="360.992" src={isShorcut05 ? imgImage5 : isShorcut04 ? imgImage4 : isShorcut03 ? imgImage3 : imgImage2} width="166.286" />
                    </div>
                    {isShorcut02OrShorcut04OrShorcut05 && <div className={`${String.raw`-translate-x-1/2 absolute border-2 border-[var(--border-danger-default,#ff5040)] border-solid mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[692.888px_519.666px] `}${isShorcut05 ? "h-[26px] left-[calc(50%+60px)] mask-position-[-386.07px_-107.006px] rounded-[13px] top-[34px] w-[41px]" : isShorcut04 ? "h-[26px] left-[calc(50%+0.5px)] mask-position-[-270.07px_-408.006px] rounded-[13px] top-[335px] w-[154px]" : "left-[calc(50%+63.5px)] mask-position-[-394.07px_-399.006px] rounded-[100px] size-[32px] top-[326px]"}`} id={isShorcut05 ? "node-15561_3734" : isShorcut04 ? "node-15561_3170" : "node-15561_1597"} style={{ maskImage: `url("${imgImage}")` }} />}
                  </div>
                </div>
                <div className={`absolute ${isShorcut05 ? "flex h-[52.258px] items-center justify-center left-[252px] top-[60px] w-[50.255px]" : isShorcut04 ? "flex h-[53.445px] items-center justify-center left-[259px] top-[307px] w-[55.103px]" : isShorcut03 ? String.raw`border-2 border-[var(--border-danger-default,#ff5040)] border-solid h-[26px] left-[145px] rounded-[12px] top-[266px] w-[117px]` : "flex h-[53.445px] items-center justify-center left-[265px] top-[302px] w-[55.103px]"}`} id={isShorcut05 ? "node-15561_3735" : isShorcut04 ? "node-15561_3171" : isShorcut03 ? "node-15561_3659" : "node-15561_1642"}>
                  {isShorcut02OrShorcut04OrShorcut05 && (
                    <div className={`flex-none ${isShorcut05 ? "rotate-[13.17deg]" : "rotate-[-70.88deg]"}`}>
                      <div className="h-[44px] relative w-[41.315px]" data-name="Artboard 3 1">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgArtboard31} />
                      </div>
                    </div>
                  )}
                </div>
                {isShorcut03 && (
                  <div className="absolute flex h-[50.972px] items-center justify-center left-[242px] top-[274px] w-[48.839px]" data-node-id="15561:1856">
                    <div className="flex-none rotate-[10.82deg]">
                      <div className="h-[44px] relative w-[41.315px]" data-name="Artboard 3 1">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgArtboard31} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="content-stretch flex flex-col gap-[var(--spacing-24x,24px)] items-center relative shrink-0 w-[343px]" id={isShorcut05 ? "node-15561_3736" : isShorcut04 ? "node-15561_3172" : isShorcut03 ? "node-15561_1857" : "node-15561_1438"} data-name="Description">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-center w-full" id={isShorcut05 ? "node-15561_3737" : isShorcut04 ? "node-15561_3173" : isShorcut03 ? "node-15561_1858" : "node-15561_1439"} data-name="Content">
                  <p className="font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-lg,26px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-lg,18px)] w-full" id={isShorcut05 ? "node-15561_3738" : isShorcut04 ? "node-15561_3174" : isShorcut03 ? "node-15561_1859" : "node-15561_1440"}>
                    {isShorcut05 ? 'Bước 4: Chọn “Thêm"' : isShorcut04 ? 'Bước 3: Chọn “Thêm vào màn hình chính"' : isShorcut03 ? 'Bước 2: Chọn “Chia sẻ" trên Menu' : isShorcut02 ? "Bước 1: Nhấn vào nút “...”" : ""}
                  </p>
                  <p className={`${String.raw`font-[family-name:var(--font-family-typeface,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-full `}${isShorcut04 ? "whitespace-pre-wrap" : ""}`} id={isShorcut05 ? "node-15561_3739" : isShorcut04 ? "node-15561_3175" : isShorcut03 ? "node-15561_1860" : "node-15561_1441"}>
                    {isShorcut05 ? 'Để hoàn tất thêm vào Màn hình chính, chọn “Thêm"' : isShorcut04 ? "Trên  menu hiện ra, chọn “Thêm vào màn hình chính”" : isShorcut03 ? 'Trên menu hiện ra, chọn biểu tượng “Chia sẻ"' : isShorcut02 ? "Trên thanh trình duyệt, nhấn vào nút biểu tượng “...”" : ""}
                  </p>
                </div>
                <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex items-center justify-center p-[var(--spacing-8x,8px)] relative rounded-[1000px] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0" id={isShorcut05 ? "node-15561_3740" : isShorcut04 ? "node-15561_3176" : isShorcut03 ? "node-15561_1861" : "node-15561_1442"} data-name="Slider/Glass">
                  <div className="content-stretch flex gap-[var(--spacing-4x,4px)] items-start relative shrink-0" id={isShorcut05 ? "node-I15561_3740-12230_22572" : isShorcut04 ? "node-I15561_3176-12230_22572" : isShorcut03 ? "node-I15561_1861-12230_22572" : "node-I15561_1442-12230_22572"} data-name="_Dot variables">
                    <Dot className="bg-[var(--bg-brand-strong,#3079ff)] relative rounded-[12px] shrink-0 size-[6px]" />
                    <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />
                    <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />
                    <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />
                    <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />
                  </div>
                </div>
              </div>
            </>
          )}
          {isShorcut01 && (
            <>
              <div className="content-stretch flex gap-[var(--spacing-16x,16px)] h-[390px] items-center px-[var(--spacing-32x,32px)] relative shrink-0 w-[375px]" data-node-id="15561:1610" data-name="Image">
                {children || (
                  <>
                    <div className="h-[374px] overflow-clip relative shrink-0 w-[184px]" data-node-id="15561:1611" data-name="iPhone">
                      <div className="absolute h-[519.666px] left-[-254.67px] top-[-73.01px] w-[692.888px]" data-node-id="15561:1612" data-name="Body">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBody} />
                      </div>
                      <div className="absolute contents left-[-254.67px] top-[-73.01px]" data-node-id="15561:1613" data-name="Screen">
                        <div className="absolute h-[360.992px] left-[8.63px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-263.301px_-79.337px] mask-size-[692.888px_519.666px] top-[6.33px] w-[166.286px]" data-node-id="15561:1615" style={{ maskImage: `url("${imgImage}")` }} data-name="image">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="360.992" src={imgImage1} width="166.286" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute h-[110.5px] left-[168.5px] top-[144.5px] w-[145px]" data-node-id="15561:1622">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
                    </div>
                    <div className="bg-[var(--bg-neutral-white,white)] border-0 border-[var(--border-brand-light,#acc9ff)] border-solid content-stretch flex flex-col items-center justify-center overflow-clip p-[8px] relative rounded-[24px] shadow-[0px_9.25px_74px_0px_rgba(10,13,18,0.08)] shrink-0 size-[111px]" data-node-id="15561:1626" data-name="Icon/ Utilities">
                      <div className="aspect-[44/44] overflow-clip relative shrink-0 w-full" data-node-id="I15561:1626;13051:24911" data-name="Display area">
                        <div className="-translate-x-1/2 absolute aspect-[49/45] bottom-[-4.55%] left-[calc(50%-2.02px)] top-[2.27%]" data-node-id="I15561:1626;13051:24912" data-name="image 25225">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img alt="" className="absolute h-full left-[4.93%] max-w-none top-0 w-[100.83%]" src={imgImage25225} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex items-center justify-center p-[var(--spacing-8x,8px)] relative rounded-[1000px] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0" data-node-id="15561:9117" data-name="Slider/Glass">
                <div className="content-stretch flex gap-[var(--spacing-4x,4px)] items-start relative shrink-0" data-node-id="I15561:9117;12230:22572" data-name="_Dot variables">
                  <Dot className="bg-[var(--bg-brand-strong,#3079ff)] relative rounded-[12px] shrink-0 size-[6px]" />
                  <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />
                  <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />
                  <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />
                  <Dot className="bg-[var(--bg-neutral-disabled,#e0e0e0)] relative rounded-[12px] shrink-0 size-[6px]" state={false} />
                </div>
              </div>
            </>
          )}
        </div>
      )}
      {isShorcut01OrShorcut02OrShorcut03OrShorcut04OrShorcut05 && showSnackbar && (
        <div className="-translate-x-1/2 absolute bg-[var(--bg-neutral-contrast,#34404b)] border border-[rgba(255,255,255,0.8)] border-solid content-stretch flex gap-[8px] h-[56px] items-center justify-center left-1/2 p-[var(--spacing-16x,16px)] rounded-[var(-
// ...truncated
