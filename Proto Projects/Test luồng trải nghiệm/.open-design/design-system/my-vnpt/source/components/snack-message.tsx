// Source: docsite/source/live-contexts/12539-1350.json (node 12539:1350)
type SnackMessageProps = {
  className?: string;
  type?: "Success" | "Failed";
};

export default function SnackMessage({ className, type = "Success" }: SnackMessageProps) {
  const isFailed = type === "Failed";
  const isSuccess = type === "Success";
  return (
    <div className={className || "border border-[rgba(255,255,255,0.8)] border-solid content-stretch flex gap-[8px] items-center overflow-clip p-[var(--spacing-12x,12px)] relative rounded-[var(--radius-16x,16px)] w-[343px]"} id={isFailed ? "node-12539_1349" : "node-12539_1348"} style={isFailed ? { backgroundImage: "linear-gradient(174.98834436327854deg, var(--light-red-6,rgb(255, 80, 64)) 39.813%, var(--light-red-4,rgb(255, 145, 135)) 119.21%)" } : { backgroundImage: "linear-gradient(173.20198720524985deg, var(--light-green-6,rgb(51, 204, 128)) 49.128%, var(--light-green-4,rgb(129, 241, 185)) 111.81%)" }}>
      {isSuccess && (
        <>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="12533:1236" data-name="Check-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I12533:1236;9323:37976" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] justify-end leading-[0] min-w-px relative text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)]" data-node-id="12533:1237">
            <p className="leading-[var(--font-line-height-sm,20px)]">Blocked conection successfully</p>
          </div>
        </>
      )}
      {isFailed && (
        <>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="12533:1241" data-name="Xmark-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I12533:1241;9323:39705" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
            </div>
          </div>
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] justify-end leading-[0] min-w-px relative text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-sm,14px)]" data-node-id="12533:1242">
            <p className="leading-[var(--font-line-height-sm,20px)]">Blocked conection successfully</p>
          </div>
        </>
      )}
    </div>
  );
}
