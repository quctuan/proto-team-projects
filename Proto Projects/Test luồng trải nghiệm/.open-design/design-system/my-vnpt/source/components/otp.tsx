// Source: docsite/source/live-contexts/11882-750.json (node 11882:750)
type OtpFieldProps = {
  className?: string;
  type?: "typing" | "default" | "active" | "Error";
};

export default function OtpField({ className, type = "typing" }: OtpFieldProps) {
  const isError = type === "Error";
  return (
    <div className={className || `${String.raw`bg-gradient-to-b border border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] size-[48px] to-[var(--light-gray-1,#f4f4f4)] `}${isError ? String.raw`border-[var(--border-danger-default,#ff5040)]` : ["active", "default"].includes(type) ? "border-[#ededed]" : "border-[#ededed] gap-[10px]"}`} id={type === "default" ? "node-11882_756" : isError ? "node-15898_2958" : type === "active" ? "node-11882_754" : "node-11882_751"}>
      {["active", "Error"].includes(type) && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-2xl,32px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-2xl,24px)] text-center whitespace-nowrap" id={isError ? "node-15898_2959" : "node-11882_755"}>
          8
        </p>
      )}
      {type === "typing" && (
        <div className="h-[24px] relative shrink-0 w-[2px]" data-node-id="11882:753" data-name="Type cursor">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-full left-[-50%] max-w-none top-0 w-[200%]" src={imgTypeCursor} />
          </div>
        </div>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/11882-758.json (node 11882:758)
type OtpFieldProps = {
  className?: string;
  type?: "typing" | "default" | "active" | "Error";
};

function OtpField({ className, type = "typing" }: OtpFieldProps) {
  const isError = type === "Error";
  return (
    <div className={className || `${String.raw`bg-gradient-to-b border border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] size-[48px] to-[var(--light-gray-1,#f4f4f4)] `}${isError ? String.raw`border-[var(--border-danger-default,#ff5040)]` : ["active", "default"].includes(type) ? "border-[#ededed]" : "border-[#ededed] gap-[10px]"}`} id={type === "default" ? "node-11882_756" : isError ? "node-15898_2958" : type === "active" ? "node-11882_754" : "node-11882_751"}>
      {["active", "Error"].includes(type) && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Bold')] font-[var(--font-weight-bold,normal)] leading-[var(--font-line-height-2xl,32px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-2xl,24px)] text-center whitespace-nowrap" id={isError ? "node-15898_2959" : "node-11882_755"}>
          8
        </p>
      )}
      {type === "typing" && (
        <div className="h-[24px] relative shrink-0 w-[2px]" data-node-id="11882:753" data-name="Type cursor">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-full left-[-50%] max-w-none top-0 w-[200%]" src={imgTypeCursor} />
          </div>
        </div>
      )}
    </div>
  );
}

type OtpInputProps = {
  className?: string;
  state?: "error" | "focus" | "typing" | "active";
};

export default function OtpInput({ className, state = "focus" }: OtpInputProps) {
  const isActive = state === "active";
  const isError = state === "error";
  const isFocusOrTypingOrActive = ["focus", "typing", "active"].includes(state);
  const isTyping = state === "typing";
  const isTypingOrActive = ["typing", "active"].includes(state);
  return (
    <div className={className || `content-stretch flex items-start relative w-[343px] ${isError ? "flex-col gap-[8px]" : "justify-between"}`} id={isError ? "node-11882_780" : isActive ? "node-11882_773" : isTyping ? "node-11882_766" : "node-11882_759"}>
      {isFocusOrTypingOrActive && (
        <>
          <OtpField className={`${String.raw`bg-gradient-to-b border border-[#ededed] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)] `}${isTypingOrActive ? "" : "gap-[10px]"}`} type={isTypingOrActive ? "active" : undefined} />
          <OtpField className={`${String.raw`bg-gradient-to-b border border-[#ededed] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)] `}${isTyping ? "gap-[10px]" : ""}`} type={isActive ? "active" : state === "focus" ? "default" : undefined} />
          <OtpField className="bg-gradient-to-b border border-[#ededed] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" type={isActive ? "active" : "default"} />
          <OtpField className="bg-gradient-to-b border border-[#ededed] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" type={isActive ? "active" : "default"} />
          <OtpField className="bg-gradient-to-b border border-[#ededed] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" type={isActive ? "active" : "default"} />
          <OtpField className="bg-gradient-to-b border border-[#ededed] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" type={isActive ? "active" : "default"} />
        </>
      )}
      {isError && (
        <>
          <div className="content-stretch flex items-start justify-between relative shrink-0 w-[343px]" data-node-id="11882:781" data-name="OTP Input">
            <OtpField className="bg-gradient-to-b border border-[var(--border-danger-default,#ff5040)] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" type="Error" />
            <OtpField className="bg-gradient-to-b border border-[var(--border-danger-default,#ff5040)] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" type="Error" />
            <OtpField className="bg-gradient-to-b border border-[var(--border-danger-default,#ff5040)] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" type="Error" />
            <OtpField className="bg-gradient-to-b border border-[var(--border-danger-default,#ff5040)] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" type="Error" />
            <OtpField className="bg-gradient-to-b border border-[var(--border-danger-default,#ff5040)] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" type="Error" />
            <OtpField className="bg-gradient-to-b border border-[var(--border-danger-default,#ff5040)] border-solid content-stretch flex flex-col from-[var(--base-white,white)] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[var(--radius-12x,12px)] shrink-0 size-[48px] to-[var(--light-gray-1,#f4f4f4)]" type="Error" />
          </div>
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-xs,16px)] min-w-full relative shrink-0 text-[color:var(--content-danger-default,#ff5040)] text-[length:var(--font-size-xs,12px)] w-[min-content]" data-node-id="11882:788">
            Mã OTP không đúng. Bạn Vui lòng thử lại
          </p>
        </>
      )}
    </div>
  );
}
