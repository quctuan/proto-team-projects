// Source: docsite/source/live-contexts/26-25077.json (node 26:25077)
type StatusStatusDotProps = {
  className?: string;
  type?: "Active" | "Inactive" | "Error";
};

export default function StatusStatusDot({ className, type = "Active" }: StatusStatusDotProps) {
  const isError = type === "Error";
  const isInactive = type === "Inactive";
  return (
    <div className={className || "content-stretch flex gap-[8px] items-center relative"} id={isError ? "node-26_25084" : isInactive ? "node-26_25081" : "node-26_25078"}>
      <div className="relative shrink-0 size-[8px]" id={isError ? "node-26_25085" : isInactive ? "node-26_25082" : "node-26_25079"}>
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={isError ? imgEllipse1651 : isInactive ? imgEllipse1650 : imgEllipse1649} />
      </div>
      <p className={`${String.raw`[word-break:break-word] font-[family-name:var(--font-family-ios,"SF_Pro_Display:Medium")] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[length:var(--font-size-sm,14px)] whitespace-nowrap `}${isError ? String.raw`text-[color:var(--content-danger-default,#ff5040)]` : isInactive ? String.raw`text-[color:var(--content-neutral-medium,#717981)]` : String.raw`text-[color:var(--content-success-default,#33cc80)]`}`} id={isError ? "node-26_25086" : isInactive ? "node-26_25083" : "node-26_25080"}>
        {isError ? "Chặn kết nối" : isInactive ? "Chưa kích hoạt" : "Đang kích hoạt"}
      </p>
    </div>
  );
}

// Source: docsite/source/live-contexts/13949-3166.json (node 13949:3166)
type StatusTagIconProps = {
  className?: string;
  type?: "Hot" | "Mới" | "Ngày Vàng" | "Discount";
};

export default function StatusTagIcon({ className, type = "Ngày Vàng" }: StatusTagIconProps) {
  const isDiscount = type === "Discount";
  const isMi = type === "Mới";
  const isNgayVang = type === "Ngày Vàng";
  return (
    <div className={className || `border border-solid content-stretch flex items-center px-[var(--spacing-6x,6px)] py-[var(--spacing-xxs,2px)] relative rounded-bl-[var(--radius-4x,4px)] rounded-br-[var(--radius-12x,12px)] rounded-tl-[var(--radius-12x,12px)] rounded-tr-[var(--radius-12x,12px)] ${isDiscount ? String.raw`bg-[var(--bg-success-strong,#33cc80)] border-[var(--border-success-light,#a8f0cc)]` : isNgayVang ? String.raw`bg-[var(--bg-warning-strong,#ffbe40)] border-[var(--border-warning-light,#ffe4af)]` : String.raw`bg-[var(--bg-danger-strong,#ff5040)] border-[var(--border-danger-light,#ffb6af)]`}`} id={isDiscount ? "node-13949_6196" : isNgayVang ? "node-13949_6195" : isMi ? "node-13949_6198" : "node-13949_6197"}>
      <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-xs,12px)] text-center whitespace-nowrap" id={isDiscount ? "node-13949_6194" : isNgayVang ? "node-13949_6188" : isMi ? "node-13949_6190" : "node-13949_6192"}>
        {isDiscount ? "-30%" : isMi ? "Mới" : type === "Hot" ? "Hot" : "Ngày Vàng"}
      </p>
    </div>
  );
}

// Source: docsite/source/live-contexts/11817-12115.json (node 11817:12115)
type StatusStatusChipProps = {
  className?: string;
  showIcon?: boolean;
  type?: "Cancel" | "Brand" | "Error" | "Processing" | "Completed";
};

export default function StatusStatusChip({ className, showIcon = false, type = "Cancel" }: StatusStatusChipProps) {
  const isBrand = type === "Brand";
  const isBrandOrErrorOrProcessingOrCompleted = ["Brand", "Error", "Processing", "Completed"].includes(type);
  const isCancel = type === "Cancel";
  const isCompleted = type === "Completed";
  const isError = type === "Error";
  const isProcessing = type === "Processing";
  return (
    <div className={className || `${String.raw`content-stretch flex gap-[var(--spacing-2x,2px)] items-center justify-center px-[8px] py-[2px] relative rounded-[var(--radius-rounded-pill,999px)] `}${isCompleted ? String.raw`bg-[var(--bg-success-strong,#33cc80)]` : isProcessing ? String.raw`bg-[var(--bg-warning-strong,#ffbe40)]` : isError ? String.raw`bg-[var(--bg-danger-strong,#ff5040)]` : isBrand ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : String.raw`bg-[var(--bg-neutral-strong,#e0e0e0)]`}`} id={isCompleted ? "node-11817_12265" : isProcessing ? "node-11817_12263" : isError ? "node-11817_12261" : isBrand ? "node-11817_12116" : "node-4_3448"}>
      {isBrandOrErrorOrProcessingOrCompleted && showIcon && (
        <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="11843:11974" data-name="Arrow-up">
          <div className="absolute inset-[8.33%]" data-node-id="I11843:11974;9323:37156" data-name="Live area">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
          </div>
        </div>
      )}
      {isBrandOrErrorOrProcessingOrCompleted && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-neutral-white,white)] text-[length:var(--font-size-xs,12px)] whitespace-nowrap" id={isCompleted ? "node-11817_12266" : isProcessing ? "node-11817_12264" : isError ? "node-11817_12262" : "node-11817_12117"}>
          {isCompleted ? "Success" : isProcessing ? "Warning" : isError ? "Danger" : isBrand ? "Brand" : ""}
        </p>
      )}
      {isCancel && showIcon && (
        <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="11843:11978" data-name="Arrow-up">
          <div className="absolute inset-[8.33%]" data-node-id="I11843:11978;9323:37156" data-name="Live area">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
          </div>
        </div>
      )}
      {isCancel && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[color:var(--content-neutral-light,#9aa0a5)] text-[length:var(--font-size-xs,12px)] whitespace-nowrap" data-node-id="4:3449">
          Cancel
        </p>
      )}
    </div>
  );
}
