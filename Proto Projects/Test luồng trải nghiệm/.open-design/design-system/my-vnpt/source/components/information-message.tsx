// Source: docsite/source/live-contexts/116-9462.json (node 116:9462)
const imgLiveArea = "/assets/1292fddb95daad517abb89cd7f0ca30f30fdc807.svg";
type InfoMessageProps = {
  className?: string;
  message?: string;
  type?: "Info";
};

function InfoMessage({ className, message = "Số dư tài khoản không đủ để thực hiện giao dịch. Vui lòng nạp thêm để sử dụng.", type = "Info" }: InfoMessageProps) {
  return (
    <div className={className || "bg-[var(--bg-brand-medium,#eaf1ff)] border border-[#ffffffcc] border-solid content-stretch flex gap-[var(--spacing-8x,8px)] items-center p-[var(--spacing-12x,12px)] relative rounded-[var(--radius-16x,16px)] w-[343px]"} data-node-id="116:9462">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="116:9458" data-name="Information-circle">
        <div className="absolute inset-[8.33%]" data-node-id="I116:9458;9323:38555" data-name="Live area">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
        </div>
      </div>
      <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-sm,14px)]" data-node-id="116:9459">
        {message}
      </p>
    </div>
  );
}

// Source: docsite/source/live-contexts/19917-7577.json (node 19917:7577)
const imgLiveArea = "/assets/1292fddb95daad517abb89cd7f0ca30f30fdc807.svg";
const imgLiveArea1 = "/assets/032c31b2a2f90d1aa929b312dc48ab90468b9b13.svg";
type InfoMessageProps = {
  className?: string;
  message?: string;
  type?: "Info" | "Success";
};

function InfoMessage({ className, message = "Số dư tài khoản không đủ để thực hiện giao dịch. Vui lòng nạp thêm để sử dụng.", type = "Info" }: InfoMessageProps) {
  const isInfo = type === "Info";
  const isSuccess = type === "Success";
  return (
    <div className={className || `border border-[#ffffffcc] border-solid content-stretch flex gap-[var(--spacing-8x,8px)] items-center p-[var(--spacing-12x,12px)] relative rounded-[var(--radius-16x,16px)] w-[343px] ${isSuccess ? String.raw`bg-[var(--bg-success-medium,#d5fce9)]` : String.raw`bg-[var(--bg-brand-medium,#eaf1ff)]`}`} id={isSuccess ? "node-19917_7577" : "node-116_9462"}>
      {isInfo && (
        <>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="116:9458" data-name="Information-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I116:9458;9323:38555" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-sm,14px)]" data-node-id="116:9459">
            {message}
          </p>
        </>
      )}
      {isSuccess && (
        <>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="19917:7578" data-name="Check-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I19917:7578;9323:37976" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-success-high-contrast,#0f7a45)] text-[length:var(--font-size-sm,14px)]" data-node-id="19917:7579">
            {message}
          </p>
        </>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/10437-4709.json (node 10437:4709)
const imgLiveArea = "/assets/80600214a87faca80c434c14e58959e560fab3a4.svg";
const imgLiveArea1 = "/assets/1292fddb95daad517abb89cd7f0ca30f30fdc807.svg";
type InfoMessageProps = {
  className?: string;
  message?: string;
  type?: "Error" | "Info";
};

function InfoMessage({ className, message = "Số dư tài khoản không đủ để thực hiện giao dịch. Vui lòng nạp thêm để sử dụng.", type = "Info" }: InfoMessageProps) {
  const isError = type === "Error";
  const isInfo = type === "Info";
  return (
    <div className={className || `border border-[#ffffffcc] border-solid content-stretch flex gap-[var(--spacing-8x,8px)] items-center p-[var(--spacing-12x,12px)] relative rounded-[var(--radius-16x,16px)] w-[343px] ${isInfo ? String.raw`bg-[var(--bg-brand-medium,#eaf1ff)]` : String.raw`bg-[var(--bg-danger-medium,#ffdad7)]`}`} id={isInfo ? "node-116_9462" : "node-10437_4709"}>
      {isError && (
        <>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="10437:4700" data-name="Exclamation-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I10437:4700;9323:38289" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-danger-high-contrast,#80180f)] text-[length:var(--font-size-sm,14px)]" data-node-id="10437:4701">
            Số dư tài khoản không đủ để thực hiện giao dịch. Vui lòng nạp thêm để sử dụng.
          </p>
        </>
      )}
      {isInfo && (
        <>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="116:9458" data-name="Information-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I116:9458;9323:38555" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-sm,14px)]" data-node-id="116:9459">
            {message}
          </p>
        </>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/10437-4711.json (node 10437:4711)
const imgLiveArea = "/assets/2728e6b22047354dc3f5da108dba2337f047cae6.svg";
const imgLiveArea1 = "/assets/1292fddb95daad517abb89cd7f0ca30f30fdc807.svg";
type InfoMessageProps = {
  className?: string;
  message?: string;
  type?: "Warning" | "Info";
};

function InfoMessage({ className, message = "Số dư tài khoản không đủ để thực hiện giao dịch. Vui lòng nạp thêm để sử dụng.", type = "Info" }: InfoMessageProps) {
  const isInfo = type === "Info";
  const isWarning = type === "Warning";
  return (
    <div className={className || `border border-[#ffffffcc] border-solid content-stretch flex gap-[var(--spacing-8x,8px)] items-center p-[var(--spacing-12x,12px)] relative rounded-[var(--radius-16x,16px)] w-[343px] ${isInfo ? String.raw`bg-[var(--bg-brand-medium,#eaf1ff)]` : String.raw`bg-[var(--bg-warning-medium,#fff2d7)]`}`} id={isInfo ? "node-116_9462" : "node-10437_4711"}>
      {isWarning && (
        <>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="10437:4695" data-name="Exclamation-triangle">
            <div className="absolute inset-[8.33%]" data-node-id="I10437:4695;9323:38303" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-warning-high-contrast,#936811)] text-[length:var(--font-size-sm,14px)]" data-node-id="10437:4696">
            Số dư tài khoản không đủ để thực hiện giao dịch. Vui lòng nạp thêm để sử dụng.
          </p>
        </>
      )}
      {isInfo && (
        <>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="116:9458" data-name="Information-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I116:9458;9323:38555" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] min-w-px relative text-[color:var(--content-brand-high-contrast,#183d80)] text-[length:var(--font-size-sm,14px)]" data-node-id="116:9459">
            {message}
          </p>
        </>
      )}
    </div>
  );
}
