// Source: docsite/source/live-contexts/4475-381.json (node 4475:381)
type TooltipsProps = {
  className?: string;
  position?: "TopLeft" | "TopCenter" | "TopRight" | "BotCenter" | "BotRight" | "BotLeft";
};

export default function Tooltips({ className, position = "TopCenter" }: TooltipsProps) {
  const isBotCenter = position === "BotCenter";
  const isBotCenterOrBotLeftOrBotRight = ["BotCenter", "BotLeft", "BotRight"].includes(position);
  const isBotLeft = position === "BotLeft";
  const isBotRight = position === "BotRight";
  const isTopCenterOrTopLeftOrTopRight = ["TopCenter", "TopLeft", "TopRight"].includes(position);
  const isTopLeft = position === "TopLeft";
  const isTopRight = position === "TopRight";
  return (
    <div className={className || "content-stretch flex flex-col items-center relative"} id={isBotRight ? "node-4475_407" : isBotLeft ? "node-4475_402" : isBotCenter ? "node-4475_397" : isTopRight ? "node-4475_392" : isTopLeft ? "node-4475_387" : "node-4475_382"}>
      <div className={`content-stretch flex relative shrink-0 ${isBotCenterOrBotLeftOrBotRight ? "items-center overflow-clip p-[var(--spacing-8x,8px)] rounded-[12px]" : isTopRight ? "flex-col items-end px-[16px] w-full" : isTopLeft ? "flex-col items-start px-[16px] w-full" : "flex-col items-center w-full"}`} id={isBotRight ? "node-4475_408" : isBotLeft ? "node-4475_403" : isBotCenter ? "node-4475_398" : isTopRight ? "node-4475_393" : isTopLeft ? "node-4475_388" : "node-4475_383"}>
        {isTopCenterOrTopLeftOrTopRight && (
          <div className="h-[8px] relative shrink-0 w-[12px]" id={isTopRight ? "node-4475_394" : isTopLeft ? "node-4475_389" : "node-4475_384"}>
            <div className="absolute inset-[8.33%_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgPolygon1} />
            </div>
          </div>
        )}
        {isBotCenterOrBotLeftOrBotRight && (
          <>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgFrame48185} />
            <div className="[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" id={isBotRight ? "node-4475_409" : isBotLeft ? "node-4475_404" : "node-4475_399"}>
              <p className="leading-[var(--font-line-height-sm,20px)]">Nội dung</p>
            </div>
          </>
        )}
      </div>
      <div className={`flex relative shrink-0 ${isBotRight ? "items-center justify-center w-full" : isBotLeft ? "content-stretch flex-col items-start px-[16px] w-full" : isBotCenter ? "content-stretch flex-col items-center w-full" : "content-stretch items-center overflow-clip p-[var(--spacing-8x,8px)] rounded-[12px]"}`} id={isBotRight ? "node-4475_410" : isBotLeft ? "node-4475_405" : isBotCenter ? "node-4475_400" : isTopRight ? "node-4475_395" : isTopLeft ? "node-4475_390" : "node-4475_385"}>
        {isTopCenterOrTopLeftOrTopRight && <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgFrame48185} />}
        <div className={isBotRight ? "-scale-y-100 flex-none w-full" : ["BotCenter", "BotLeft"].includes(position) ? "flex items-center justify-center relative shrink-0" : String.raw`[word-break:break-word] flex flex-col font-[family-name:var(--font-family-ios,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)] justify-center leading-[0] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap`} id={isBotLeft ? "node-4475_406" : isBotCenter ? "node-4475_401" : isTopRight ? "node-4475_396" : isTopLeft ? "node-4475_391" : position === "TopCenter" ? "node-4475_386" : undefined}>
          {isTopCenterOrTopLeftOrTopRight && <p className="leading-[var(--font-line-height-sm,20px)]">Nội dung</p>}
          {isBotCenterOrBotLeftOrBotRight && (
            <div className={isBotRight ? "content-stretch flex flex-col items-end px-[16px] relative w-full" : "-scale-y-100 flex-none"}>
              <div className={`h-[8px] relative w-[12px] ${isBotRight ? "shrink-0" : ""}`} id={isBotRight ? "node-4475_411" : undefined}>
                <div className="absolute inset-[8.33%_0_0_0]">
                  <img alt="" className="block max-w-none size-full" src={imgPolygon1} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
