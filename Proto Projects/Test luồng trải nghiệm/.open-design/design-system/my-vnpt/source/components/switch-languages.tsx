// Source: docsite/source/live-contexts/11852-10923.json (node 11852:10923)
type SwitchLanguage02Props = {
  className?: string;
  vietnam?: boolean;
};

export default function SwitchLanguage02({ className, vietnam = true }: SwitchLanguage02Props) {
  const isNotVietnam = !vietnam;
  return (
    <div className={className || "content-stretch flex gap-[var(--spacing-12x,12px)] items-center relative"} id={isNotVietnam ? "node-11852_10922" : "node-11852_10921"}>
      <div className="bg-[var(--transparent-white-white-60,rgba(255,255,255,0.6))] content-stretch flex gap-[var(--spacing-4x,4px)] items-center justify-center p-[var(--spacing-8x,8px)] relative rounded-[32px] shadow-[0px_-4px_24px_0px_rgba(0,0,0,0.04),0px_16px_24px_0px_rgba(0,0,0,0.06)] shrink-0" id={isNotVietnam ? "node-11852_10898" : "node-11852_10893"} data-name="Buttons/ Button Glass">
        {vietnam && (
          <div className="relative shrink-0 size-[24px]" data-node-id="11852:10894" data-name="VN">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVn} />
          </div>
        )}
        {isNotVietnam && (
          <div className="relative shrink-0 size-[24px]" data-node-id="11852:10899" data-name="GB">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGb} />
          </div>
        )}
      </div>
    </div>
  );
}

// Source: docsite/source/live-contexts/12630-11475.json (node 12630:11475)
type SwitchLanguages01Props = {
  className?: string;
  vietnam?: boolean;
};

export default function SwitchLanguages01({ className, vietnam = true }: SwitchLanguages01Props) {
  const isNotVietnam = !vietnam;
  const isVietnam = vietnam;
  return (
    <div className={className || "bg-[var(--bg-neutral-light,#f4f4f4)] border border-[var(--border-neutral-medium,#e0e0e0)] border-solid content-stretch flex gap-[var(--spacing-4x,4px)] items-center pl-[var(--spacing-4x,4px)] pr-[var(--spacing-8x,8px)] py-[var(--spacing-4x,4px)] relative rounded-[var(--radius-full,999px)]"} id={isNotVietnam ? "node-12630_11474" : "node-12630_11463"}>
      {isVietnam && (
        <>
          <div className="relative shrink-0 size-[20px]" data-node-id="12630:11458" data-name="VN">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVn} />
          </div>
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)] text-center whitespace-nowrap" data-node-id="12630:11456">
            VN
          </p>
        </>
      )}
      {isNotVietnam && (
        <>
          <div className="relative shrink-0 size-[20px]" data-node-id="12630:11470" data-name="GB">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGb} />
          </div>
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-sm,14px)] text-center whitespace-nowrap" data-node-id="12630:11471">
            EN
          </p>
        </>
      )}
    </div>
  );
}
