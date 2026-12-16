// Source: docsite/source/live-contexts/2216-1192.json (node 2216:1192)
type InputsTextAreaProps = {
  className?: string;
  state?: "Default" | "Typing" | "Filled";
};

export default function InputsTextArea({ className, state = "Default" }: InputsTextAreaProps) {
  const isDefault = state === "Default";
  const isTyping = state === "Typing";
  return (
    <div className={className || `${String.raw`content-stretch flex flex-col gap-[var(--spacing-stack-4x,4px)] items-start relative `}${isTyping ? "" : "[word-break:break-word]"}`} id={isDefault ? "node-2216_1199" : isTyping ? "node-2216_1193" : "node-4_3453"}>
      <p className={`${String.raw`font-[family-name:var(--font-family-ios,"SF_Pro_Display:Medium")] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap `}${isTyping ? "[word-break:break-word]" : ""}`} id={isDefault ? "node-2216_1200" : isTyping ? "node-2216_1194" : "node-4_3454"}>
        Note
      </p>
      <div className={`${String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-medium,#e0e0e0)] border-solid content-stretch flex flex-col gap-[16px] h-[140px] items-start p-[16px] relative rounded-[var(--radius-12x,12px)] shrink-0 w-[343px] `}${isDefault ? String.raw`font-[family-name:var(--font-family-ios,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)] text-[color:var(--content-neutral-light,#9aa0a5)]` : isTyping ? "" : String.raw`font-[family-name:var(--font-family-ios,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)]`}`} id={isDefault ? "node-2216_1201" : isTyping ? "node-2216_1195" : "node-4_3455"} data-name="Input">
        <p className={`${String.raw`flex-[1_0_0] leading-[var(--font-line-height-md,24px)] min-h-px relative text-[length:var(--font-size-md,16px)] `}${isDefault ? "w-full" : isTyping ? String.raw`[word-break:break-word] font-[family-name:var(--font-family-ios,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)] min-w-full text-[color:var(--content-neutral-light,#9aa0a5)] w-[min-content]` : String.raw`text-[color:var(--content-neutral-strong,#34404b)] w-full`}`} id={isDefault ? "node-2216_1202" : isTyping ? "node-2216_1196" : "node-4_3456"}>
          Text value
        </p>
        <p className={`${String.raw`leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[length:var(--font-size-sm,14px)] text-right `}${isDefault ? "w-full" : isTyping ? String.raw`[word-break:break-word] font-[family-name:var(--font-family-ios,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)] min-w-full text-[color:var(--content-neutral-light,#9aa0a5)] w-[min-content]` : String.raw`text-[color:var(--content-neutral-light,#9aa0a5)] w-full`}`} id={isDefault ? "node-2216_1203" : isTyping ? "node-2216_1197" : "node-4_3457"}>
          0/300
        </p>
        {isTyping && (
          <div className="absolute h-[22px] left-[15px] top-[15px] w-[2px]" data-node-id="2216:1198" data-name="Type cursor">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[95.45%] left-[-53.76%] max-w-none top-[2.27%] w-[215.05%]" src={imgTypeCursor} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Source: docsite/source/live-contexts/1-1430.json (node 1:1430)
type InputsInputTypeProps = {
  className?: string;
  type?: "Typing" | "Place holder" | "Filled" | "Password" | "Typing password" | "Active";
};

export default function InputsInputType({ className, type = "Place holder" }: InputsInputTypeProps) {
  const isActive = type === "Active";
  const isPassword = type === "Password";
  const isPlaceHolder = type === "Place holder";
  const isTyping = type === "Typing";
  const isTypingPassword = type === "Typing password";
  return (
    <div className={className || `relative ${isPassword ? "h-[18px] w-[108px]" : "content-stretch flex items-center"}`} id={isTypingPassword ? "node-1_1456" : isPassword ? "node-1_1447" : isActive ? "node-1_1441" : isTyping ? "node-1_1435" : isPlaceHolder ? "node-1_1433" : "node-1_1431"}>
      {["Filled", "Place holder"].includes(type) && (
        <p className={`${String.raw`[word-break:break-word] font-[family-name:var(--font-family-ios,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[length:var(--font-size-md,16px)] whitespace-nowrap `}${isPlaceHolder ? String.raw`text-[color:var(--content-neutral-placeholder,#c2c6c9)]` : String.raw`text-[color:var(--content-neutral-strong,#34404b)]`}`} id={isPlaceHolder ? "node-1_1434" : "node-1_1432"}>
          {type === "Filled" ? "Filled content" : "Place holder"}
        </p>
      )}
      {["Typing", "Active"].includes(type) && (
        <div className="content-stretch flex items-center relative shrink-0" id={isActive ? "node-1_1442" : "node-1_1436"}>
          {isTyping && (
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="1:1437">
              Typing
            </p>
          )}
          <div className="h-[22px] relative shrink-0 w-[2px]" id={isActive ? "node-1_1443" : "node-1_1438"} data-name="Type cursor">
            <div className="absolute bg-[#d6e4ff] inset-[2.27%_-7.52%_2.27%_0]" id={isActive ? "node-1_1444" : "node-1_1439"} data-name="Type cursor" />
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[95.45%] left-[-53.76%] max-w-none top-[2.27%] w-[215.05%]" src={imgTypeCursor} />
            </div>
          </div>
          {isActive && (
            <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-placeholder,#c2c6c9)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="1:1446">
              Place holder
            </p>
          )}
        </div>
      )}
      {isPassword && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypePassword} />}
      {isTypingPassword && (
        <>
          <div className="h-[18px] relative shrink-0 w-[38px]" data-node-id="1:1457" data-name="Password">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPassword} />
          </div>
          <div className="h-[22px] relative shrink-0 w-[2px]" data-node-id="1:1461" data-name="Type cursor">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[95.45%] left-[-53.76%] max-w-none top-[2.27%] w-[215.05%]" src={imgTypeCursor} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/3254-3394.json (node 3254:3394)
type InputsSearchInputProps = {
  className?: string;
  destructive?: "False";
  hintMessage?: boolean;
  leftIcon?: React.ReactNode | null;
  leftIcon1?: boolean;
  positive?: "False";
  rightIcon?: boolean;
  rightIcon2?: React.ReactNode | null;
  state?: "Default" | "Typing" | "Filled" | "Disable" | "Active";
  type?: "Text";
};

export default function InputsSearchInput({ className, destructive = "False", hintMessage = true, leftIcon = null, leftIcon1 = true, positive = "False", rightIcon = true, rightIcon2 = null, state = "Default", type = "Text" }: InputsSearchInputProps) {
  const isTextAndActiveAndFalseAndFalse = type === "Text" && state === "Active" && destructive === "False" && positive === "False";
  const isTextAndDefaultAndFalseAndFalse = type === "Text" && state === "Default" && destructive === "False" && positive === "False";
  const isTextAndDisableAndFalseAndFalse = type === "Text" && state === "Disable" && destructive === "False" && positive === "False";
  const isTextAndFalseAndFalseAndIsActiveOrTyping = type === "Text" && destructive === "False" && positive === "False" && ["Active", "Typing"].includes(state);
  const isTextAndFalseAndFalseAndIsActiveOrTypingOrFilled = type === "Text" && destructive === "False" && positive === "False" && ["Active", "Typing", "Filled"].includes(state);
  const isTextAndFilledAndFalseAndFalse = type === "Text" && state === "Filled" && destructive === "False" && positive === "False";
  const isTextAndTypingAndFalseAndFalse = type === "Text" && state === "Typing" && destructive === "False" && positive === "False";
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--spacing-stack-4x,4px)] items-start relative w-[343px]"} id={isTextAndDisableAndFalseAndFalse ? "node-3254_3485" : isTextAndFilledAndFalseAndFalse ? "node-3254_3425" : isTextAndTypingAndFalseAndFalse ? "node-3254_3405" : isTextAndActiveAndFalseAndFalse ? "node-3254_3415" : "node-3254_3395"}>
      <div className={`${String.raw`content-stretch flex gap-[var(--spacing-inline-8x,8px)] items-center px-[16px] py-[12px] relative rounded-[var(--radius-full,999px)] shrink-0 w-full `}${isTextAndDisableAndFalseAndFalse ? String.raw`bg-[var(--bg-neutral-disabled,#e0e0e0)]` : isTextAndFalseAndFalseAndIsActiveOrTyping ? String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-brand-default,#3079ff)] border-solid` : String.raw`bg-[var(--bg-neutral-white,white)] border border-[var(--border-neutral-medium,#e0e0e0)] border-solid`}`} id={isTextAndDisableAndFalseAndFalse ? "node-3254_3489" : isTextAndFilledAndFalseAndFalse ? "node-3254_3429" : isTextAndTypingAndFalseAndFalse ? "node-3254_3409" : isTextAndActiveAndFalseAndFalse ? "node-3254_3419" : "node-3254_3399"} data-name="Input">
        <div className="content-stretch flex flex-[1_0_0] gap-[var(--spacing-inline-12x,12px)] items-center min-w-px relative" id={isTextAndDisableAndFalseAndFalse ? "node-3254_3490" : isTextAndFilledAndFalseAndFalse ? "node-3254_3430" : isTextAndTypingAndFalseAndFalse ? "node-3254_3410" : isTextAndActiveAndFalseAndFalse ? "node-3254_3420" : "node-3254_3400"} data-name="Content">
          {isTextAndFalseAndFalseAndIsActiveOrTypingOrFilled &&
            leftIcon1 &&
            (leftIcon || (
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="3254:3421" data-name="Search">
                <div className="absolute inset-[8.33%]" data-node-id="I3254:3421;9323:39087" data-name="Live area">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea2} />
                </div>
              </div>
            ))}
          {isTextAndFalseAndFalseAndIsActiveOrTypingOrFilled && (
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" id={isTextAndFilledAndFalseAndFalse ? "node-3254_3432" : isTextAndTypingAndFalseAndFalse ? "node-3254_3412" : "node-3254_3422"} data-name="Inputs/Input type">
              {isTextAndFalseAndFalseAndIsActiveOrTyping && (
                <div className="content-stretch flex items-center relative shrink-0" id={isTextAndTypingAndFalseAndFalse ? "node-I3254_3412-1_1436" : "node-I3254_3422-1_1442"}>
                  {isTextAndActiveAndFalseAndFalse && (
                    <div className="h-[22px] relative shrink-0 w-[2px]" data-node-id="I3254:3422;1:1443" data-name="Type cursor">
                      <div className="absolute bg-[#d6e4ff] inset-[2.27%_-7.52%_2.27%_0]" data-node-id="I3254:3422;1:1444" data-name="Type cursor" />
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute h-[95.45%] left-[-53.76%] max-w-none top-[2.27%] w-[215.05%]" src={imgTypeCursor} />
                      </div>
                    </div>
                  )}
                  <p className={`${String.raw`[word-break:break-word] font-[family-name:var(--font-family-ios,"SF_Pro_Display:Regular")] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[length:var(--font-size-md,16px)] whitespace-nowrap `}${isTextAndTypingAndFalseAndFalse ? String.raw`text-[color:var(--content-neutral-strong,#34404b)]` : String.raw`text-[color:var(--content-neutral-light,#9aa0a5)]`}`} id={isTextAndTypingAndFalseAndFalse ? "node-I3254_3412-1_1437" : "node-I3254_3422-1_1446"}>
                    {isTextAndTypingAndFalseAndFalse ? "Typing" : isTextAndActiveAndFalseAndFalse ? "Place holder" : ""}
                  </p>
                  {isTextAndTypingAndFalseAndFalse && (
                    <div className="h-[22px] relative shrink-0 w-[2px]" data-node-id="I3254:3412;1:1438" data-name="Type cursor">
                      <div className="absolute bg-[#d6e4ff] inset-[2.27%_-7.52%_2.27%_0]" data-node-id="I3254:3412;1:1439" data-name="Type cursor" />
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute h-[95.45%] left-[-53.76%] max-w-none top-[2.27%] w-[215.05%]" src={imgTypeCursor} />
                      </div>
                    </div>
                  )}
                </div>
              )}
              {isTextAndFilledAndFalseAndFalse && (
                <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-strong,#34404b)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="I3254:3432;1:1432">
                  Filled content
                </p>
              )}
            </div>
          )}
          {isTextAndDefaultAndFalseAndFalse &&
            leftIcon1 &&
            (leftIcon || (
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="3254:3401" data-name="Search">
                <div className="absolute inset-[8.33%]" data-node-id="I3254:3401;9323:39087" data-name="Live area">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
                </div>
              </div>
            ))}
          {isTextAndDefaultAndFalseAndFalse && (
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="3254:3402" data-name="Inputs/Input type">
              <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-light,#9aa0a5)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="I3254:3402;1:1434">
                Place holder
              </p>
            </div>
          )}
          {isTextAndDisableAndFalseAndFalse &&
            leftIcon1 &&
            (leftIcon || (
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="3254:3491" data-name="Search">
                <div className="absolute inset-[8.33%]" data-node-id="I3254:3491;9323:39087" data-name="Live area">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea3} />
                </div>
              </div>
            ))}
          {isTextAndDisableAndFalseAndFalse && (
            <div className="content-stretch flex items-center relative shrink-0" data-node-id="3254:3492" data-name="Inputs/Input type">
              <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-md,24px)] relative shrink-0 text-[color:var(--content-neutral-disabled,#9aa0a5)] text-[length:var(--font-size-md,16px)] whitespace-nowrap" data-node-id="I3254:3492;1:1434">
                Place holder
              </p>
            </div>
          )}
        </div>
        {isTextAndFalseAndFalseAndIsActiveOrTypingOrFilled &&
          rightIcon &&
          (rightIcon2 || (
            <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="3254:3423" data-name="Xmark-circle">
              <div className="absolute inset-[8.33%]" data-node-id="I3254:3423;9323:39705" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
              </div>
            </div>
          ))}
        {isTextAndDefaultAndFalseAndFalse &&
          rightIcon &&
          (rightIcon2 || (
            <div className="opacity-0 overflow-clip relative shrink-0 size-[20px]" data-node-id="3254:3403" data-name="Xmark-circle">
              <div className="absolute inset-[8.33%]" data-node-id="I3254:3403;9323:39705" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea1} />
              </div>
            </div>
          ))}
        {isTextAndDisableAndFalseAndFalse &&
          rightIcon &&
          (rightIcon2 || (
            <div className="opacity-0 overflow-clip relative shrink-0 size-[20px]" data-node-id="3254:3493" data-name="Xmark-circle">
              <div className="absolute inset-[8.33%]" data-node-id="I3254:3493;9323:39705" data-name="Live area">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea4} />
              </div>
            </div>
          ))}
      </div>
      {hintMessage && (
        <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Regular')] font-[var(--font-weight-regular,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] w-[343px]" data-node-id="3254:3404">
          Hint message here.
        </p>
      )}
    </div>
  );
}

// Source: docsite/source/live-contexts/5201-8821.json (node 5201:8821)
function TypeCursor({ className }: { className?: string }) {
  return (
    <div className={className || "h-[20px] relative w-px"} data-node-id="5201:8629" data-name="Type cursor">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-50%] max-w-none top-0 w-[200%]" src={imgTypeCursor} />
      </div>
    </div>
  );
}

type InputsBigInputProps = {
  className?: string;
  destructive?: boolean;
  hintMessage?: boolean;
  label?: boolean;
  positive?: boolean;
  rightIcon?: boolean;
  state?: "Default" | "Active" | "Typing" | "Filled";
  type?: "Amount" | "Value";
};

export default function InputsBigInput({ className, destructive = false, hintMessage = true, label = true, positive = false, rightIcon = true, state = "Default", type = "Amount" }: InputsBigInputProps) {
  const isAmountAndActiveAndNotDestructiveAndNotPositive = type === "Amount" && state === "Active" && !destructive && !positive;
  const isAmountAndDefaultAndNotDestructiveAndPositive = type === "Amount" && state === "Default" && !destructive && positive;
  const isAmountAndFilledAndDestructiveAndNotPositive = type === "Amount" && state === "Filled" && destructive && !positive;
  const isAmountAndFilledAndNotDestructiveAndNotPositive = type === "Amount" && state === "Filled" && !destructive && !positive;
  const isAmountAndTypingAndNotDestructiveAndNotPositive = type === "Amount" && state === "Typing" && !destructive && !positive;
  const isFilledAndNotDestructiveAndNotPositive = state === "Filled" && !destructive && !positive;
  const isTypingAndNotDestructiveAndNotPositive = state === "Typing" && !destructive && !positive;
  const isValueAndActiveAndNotDestructiveAndNotPositive = type === "Value" && state === "Active" && !destructive && !positive;
  const isValueAndDefaultAndNotDestructiveAndNotPositive = type === "Value" && state === "Default" && !destructive && !positive;
  const isValueAndFilledAndNotDestructiveAndNotPositive = type === "Value" && state === "Filled" && !destructive && !positive;
  const isValueAndTypingAndNotDestructiveAndNotPositive = type === "Value" && state === "Typing" && !destructive && !positive;
  return (
    <div className={className || `${String.raw`content-stretch flex flex-col gap-[var(--spacing-stack-4x,4px)] items-start relative `}${isAmountAndFilledAndDestructiveAndNotPositive ? "h-[92px]" : ""}`} id={isAmountAndDefaultAndNotDestructiveAndPositive ? "node-5201_8852" : isAmountAndFilledAndDestructiveAndNotPositive ? "node-5201_8846" : isValueAndFilledAndNotDestructiveAndNotPositive ? "node-12523_1387" : isAmountAndFilledAndNotDestructiveAndNotPositive ? "node-5201_8840" : isValueAndTypingAndNotDestructiveAndNotPositive ? "node-12523_1377" : isAmountAndTypingAndNotDestructiveAndNotPositive ? "node-5201_8834" : isValueAndActiveAndNotDestructiveAndNotPositive ? "node-12523_1367" : isAmountAndActiveAndNotDestructiveAndNotPositive ? "node-5201_8828" : isValueAndDefaultAndNotDestructiveAndNotPositive ? "node-12523_1357" : "node-5201_8822"}>
      {type === "Amount" && ((!destructive && !positive) || (state === "Filled" && destructive && !positive) || (state === "Default" && !destructive && positive)) && label && (
        <div className="content-stretch flex gap-[var(--spacing-2x,2px)] items-center pr-[16px] relative shrink-0 w-full" data-node-id="5201:9939" data-name="Label">
          <p className="[word-break:break-word] font-[family-name:var(--font-family-ios,'SF_Pro_Display:Medium')] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-sm,20px)] relative shrink-0 text-[color:var(--content-neutral-medium,#717981)] text-[length:var(--font-size-sm,14px)] whitespace-nowrap" data-node-id="5201:9940">
            Label
          </p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="5201:9942" data-name="Information-circle">
            <div className="absolute inset-[8.33%]" data-node-id="I5201:9942;9323:38555" data-name="Live area">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveArea} />
            </div>
          </div>
        </div>
      )}
      <div className={`content-stretch flex gap-[var(--spacing-8x,8px)] h-[52px] items-center relative shrink-0 w-[343px] ${isAmountAndDefaultAndNotDestructiveAndPositive ? String.raw`border-[var(--border-success-default,#33cc80)] border-b border-solid h-[52px]` : isAmountAndFilledAndDestructiveAndNotPositive ? String.raw`border-[var(--border-danger-default,#ff5040)] border-b border-solid h-[52px]` : isValueAndFilledAndNotDestructiveAndNotPositive ? "h-[52px]" : isAmountAndFilledAndNotDestructiveAndNotPositive ? String.raw`border-[var(--border-brand-default,#3079ff)] border-b border-solid h-[52px]` : type === "Amount" && !destructive && !positive && ["Active", "Typing"].includes(state) ? String.raw`border-[var(--border-brand-default,#3079ff)] border-b border-solid` : type === "Value" && !destructive && !positive && ["Default", "Active", "Typing"].includes(state) ? "" : String.raw`border-[var(--border-neutral-medium,#e0e0e0)] border-b border-solid`}`} id={isAmountAndDefaultAndNotDestructiveAndPositive ? "node-5201_8854" : isAmountAndFilledAndDestructiveAndNotPositive ? "node-5201_8848" : isValueAndFilledAndNotDestructiveAndNotPositive ? "node-12523_1392" : isAmountAndFilledAndNotDestructiveAndNotPositive ? "node-5201_8842" : isValueAndTypingAndNotDestructiveAndNotPositive ? "node-12523_1382" : isAmountAndTypingAndNotDestructiveAndNotPositive ? "node-5201_8836" : isValueAndActiveAndNotDestructiveAndNotPositive ? "node-
// ...truncated
