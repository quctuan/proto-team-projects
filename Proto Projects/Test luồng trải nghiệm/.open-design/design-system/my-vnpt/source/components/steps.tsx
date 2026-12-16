// Source: docsite/source/live-contexts/12029-1443.json (node 12029:1443)
type StepProgressBaseProps = {
  className?: string;
  status?: boolean;
};

export default function StepProgressBase({ className, status = false }: StepProgressBaseProps) {
  const isStatus = status;
  return (
    <div className={className || `content-stretch flex gap-[8px] items-center justify-center p-[var(--spacing-4x,4px)] relative rounded-[var(--radius-full,999px)] size-[32px] ${isStatus ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : String.raw`bg-[var(--bg-neutral-medium,#ededed)]`}`} id={isStatus ? "node-12029_1450" : "node-12029_1444"}>
      <div className="overflow-clip relative shrink-0 size-[20px]" id={isStatus ? "node-12029_1451" : "node-12029_1445"} data-name="Clock">
        <div className="absolute inset-[8.33%]" id={isStatus ? "node-I12029_1451-9323_38139" : "node-I12029_1445-9323_38139"} data-name="Live area">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={isStatus ? imgLiveArea1 : imgLiveArea} />
        </div>
      </div>
    </div>
  );
}

// Source: docsite/source/live-contexts/12029-1436.json (node 12029:1436)
type StepBaseProps = {
  className?: string;
  state?: "Incomplete" | "Current" | "Completed";
};

export default function StepBase({ className, state = "Incomplete" }: StepBaseProps) {
  const isCompleted = state === "Completed";
  const isCurrent = state === "Current";
  return (
    <div className={className || `content-stretch flex gap-[var(--spacing-lg,12px)] items-start relative ${["Current", "Completed"].includes(state) ? "" : "drop-shadow-[0px_4px_16px_rgba(10,13,18,0.08)]"}`} id={isCompleted ? "node-12029_1441" : isCurrent ? "node-12029_1439" : "node-12029_1437"}>
      <div className={`overflow-clip relative rounded-[var(--radius-full,9999px)] shrink-0 size-[24px] ${isCompleted ? String.raw`bg-[var(--content-neutral-white,white)]` : isCurrent ? String.raw`bg-[var(--content-neutral-white,white)] shadow-[0px_0px_0px_2px_var(--foreground-neutral-white,white),0px_0px_0px_3px_var(--foreground-fg-brand,#3079ff)]` : String.raw`bg-[var(--bg-neutral-white,white)]`}`} id={isCompleted ? "node-12029_1442" : isCurrent ? "node-12029_1440" : "node-12029_1438"} data-name="_Step icon base">
        {["Incomplete", "Current"].includes(state) && (
          <div className={`absolute inset-0 ${isCurrent ? String.raw`bg-[var(--bg-brand-strong,#3079ff)] rounded-[var(--spacing-lg,12px)]` : String.raw`bg-[var(--bg-neutral-white,white)] rounded-[var(--radius-full,9999px)]`}`} id={isCurrent ? "node-I12029_1440-1139_79867" : "node-I12029_1438-1139_80098"} data-name="Content">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[8px] top-1/2" id={isCurrent ? "node-I12029_1440-1139_79868" : "node-I12029_1438-1139_80099"} data-name="Dot">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={isCurrent ? imgDot1 : imgDot} />
            </div>
          </div>
        )}
        {isCompleted && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStepIconBase} />}
      </div>
    </div>
  );
}

// Source: docsite/source/live-contexts/16060-1086.json (node 16060:1086)
type StepProgressBaseProps = {
  className?: string;
  status?: boolean;
};

function StepProgressBase({ className, status = false }: StepProgressBaseProps) {
  const isStatus = status;
  return (
    <div className={className || `content-stretch flex gap-[8px] items-center justify-center p-[var(--spacing-4x,4px)] relative rounded-[var(--radius-full,999px)] size-[32px] ${isStatus ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : String.raw`bg-[var(--bg-neutral-medium,#ededed)]`}`} id={isStatus ? "node-12029_1450" : "node-12029_1444"}>
      <div className="overflow-clip relative shrink-0 size-[20px]" id={isStatus ? "node-12029_1451" : "node-12029_1445"} data-name="Clock">
        <div className="absolute inset-[8.33%]" id={isStatus ? "node-I12029_1451-9323_38139" : "node-I12029_1445-9323_38139"} data-name="Live area">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={isStatus ? imgLiveArea1 : imgLiveArea} />
        </div>
      </div>
    </div>
  );
}

type StepperStepProgressProps = {
  className?: string;
  position?: "First" | "Middle" | "Last";
  state?: "Incomplete" | "Current";
};

export default function StepperStepProgress({ className, position = "First", state = "Incomplete" }: StepperStepProgressProps) {
  const isCurrent = state === "Current";
  const isFirstAndCurrent = position === "First" && state === "Current";
  const isFirstAndIncomplete = position === "First" && state === "Incomplete";
  const isLastAndCurrent = position === "Last" && state === "Current";
  const isMiddleAndCurrent = position === "Middle" && state === "Current";
  const isMiddleAndIncomplete = position === "Middle" && state === "Incomplete";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[32px] ${isFirstAndIncomplete ? "gap-[var(--spacing-8x,8px)]" : String.raw`gap-[var(--spacing-gap-xsmall,8px)]`}`} id={isMiddleAndIncomplete ? "node-16060_1087" : isFirstAndIncomplete ? "node-16060_1138" : isLastAndCurrent ? "node-16060_1112" : isMiddleAndCurrent ? "node-16060_1106" : isFirstAndCurrent ? "node-16060_1099" : "node-16060_1093"}>
      <div className="content-stretch flex items-center relative shrink-0 w-[68px]" id={isMiddleAndIncomplete ? "node-16060_1088" : isFirstAndIncomplete ? "node-16060_1139" : isLastAndCurrent ? "node-16060_1336" : isMiddleAndCurrent ? "node-16060_1323" : isFirstAndCurrent ? "node-16060_1310" : "node-16060_1094"} data-name="Step-style-container">
        <div className={`flex-[1_0_0] h-[6px] min-w-px mr-[-4px] relative rounded-[var(--radius-full,999px)] ${isFirstAndIncomplete ? String.raw`bg-[var(--bg-neutral-medium,#ededed)] opacity-0` : state === "Current" && ["Middle", "Last"].includes(position) ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : isFirstAndCurrent ? String.raw`bg-[var(--bg-brand-strong,#3079ff)] opacity-0` : String.raw`bg-[var(--bg-neutral-medium,#ededed)]`}`} id={isMiddleAndIncomplete ? "node-16060_1089" : isFirstAndIncomplete ? "node-16060_1140" : isLastAndCurrent ? "node-16060_1337" : isMiddleAndCurrent ? "node-16060_1324" : isFirstAndCurrent ? "node-16060_1311" : "node-16060_1095"} data-name="progress-line" />
        <StepProgressBase className={`content-stretch flex gap-[8px] items-center justify-center mr-[-4px] p-[var(--spacing-4x,4px)] relative rounded-[var(--radius-full,999px)] shrink-0 size-[32px] ${isCurrent ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : String.raw`bg-[var(--bg-neutral-medium,#ededed)]`}`} status={isCurrent ? true : undefined} />
        <div className={`flex-[1_0_0] h-[6px] min-w-px relative rounded-[var(--radius-full,999px)] ${state === "Incomplete" && ["First", "Middle"].includes(position) ? String.raw`bg-[var(--bg-neutral-medium,#ededed)]` : state === "Current" && ["First", "Middle"].includes(position) ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : String.raw`bg-[var(--bg-neutral-medium,#ededed)] opacity-0`}`} id={isMiddleAndIncomplete ? "node-16060_1091" : isFirstAndIncomplete ? "node-16060_1143" : isLastAndCurrent ? "node-16060_1339" : isMiddleAndCurrent ? "node-16060_1326" : isFirstAndCurrent ? "node-16060_1313" : "node-16060_1097"} data-name="progress-line" />
      </div>
    </div>
  );
}

// Source: docsite/source/live-contexts/15960-596.json (node 15960:596)
type StepBaseProps = {
  className?: string;
  state?: "Incomplete" | "Current" | "Completed";
};

function StepBase({ className, state = "Incomplete" }: StepBaseProps) {
  const isCompleted = state === "Completed";
  const isCurrent = state === "Current";
  return (
    <div className={className || `content-stretch flex gap-[var(--spacing-lg,12px)] items-start relative ${["Current", "Completed"].includes(state) ? "" : "drop-shadow-[0px_4px_16px_rgba(10,13,18,0.08)]"}`} id={isCompleted ? "node-12029_1441" : isCurrent ? "node-12029_1439" : "node-12029_1437"}>
      <div className={`overflow-clip relative rounded-[var(--radius-full,9999px)] shrink-0 size-[24px] ${isCompleted ? String.raw`bg-[var(--content-neutral-white,white)]` : isCurrent ? String.raw`bg-[var(--content-neutral-white,white)] shadow-[0px_0px_0px_2px_var(--foreground-neutral-white,white),0px_0px_0px_3px_var(--foreground-fg-brand,#3079ff)]` : String.raw`bg-[var(--bg-neutral-white,white)]`}`} id={isCompleted ? "node-12029_1442" : isCurrent ? "node-12029_1440" : "node-12029_1438"} data-name="_Step icon base">
        {["Incomplete", "Current"].includes(state) && (
          <div className={`absolute inset-0 ${isCurrent ? String.raw`bg-[var(--bg-brand-strong,#3079ff)] rounded-[var(--spacing-lg,12px)]` : String.raw`bg-[var(--bg-neutral-white,white)] rounded-[var(--radius-full,9999px)]`}`} id={isCurrent ? "node-I12029_1440-1139_79867" : "node-I12029_1438-1139_80098"} data-name="Content">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[8px] top-1/2" id={isCurrent ? "node-I12029_1440-1139_79868" : "node-I12029_1438-1139_80099"} data-name="Dot">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={isCurrent ? imgDot1 : imgDot} />
            </div>
          </div>
        )}
        {isCompleted && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStepIconBase} />}
      </div>
    </div>
  );
}

type StepperStepHorizontalProps = {
  className?: string;
  position?: "First" | "Middle" | "Last";
  state?: "Incomplete" | "Current" | "Completed";
};

export default function StepperStepHorizontal({ className, position = "First", state = "Incomplete" }: StepperStepHorizontalProps) {
  const isCurrent = state === "Current";
  const isFirstAndCompleted = position === "First" && state === "Completed";
  const isFirstAndCurrent = position === "First" && state === "Current";
  const isFirstAndIncomplete = position === "First" && state === "Incomplete";
  const isLastAndCompleted = position === "Last" && state === "Completed";
  const isLastAndCurrent = position === "Last" && state === "Current";
  const isLastAndIncomplete = position === "Last" && state === "Incomplete";
  const isMiddleAndCompleted = position === "Middle" && state === "Completed";
  const isMiddleAndCurrent = position === "Middle" && state === "Current";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[90px] ${isFirstAndIncomplete ? "gap-[var(--spacing-8x,8px)]" : String.raw`gap-[var(--spacing-gap-xsmall,8px)]`}`} id={isFirstAndIncomplete ? "node-15960_637" : isMiddleAndCompleted ? "node-15960_685" : isLastAndCompleted ? "node-15960_677" : isFirstAndCompleted ? "node-15960_669" : isLastAndCurrent ? "node-15960_661" : isMiddleAndCurrent ? "node-15960_653" : isFirstAndCurrent ? "node-15960_645" : isLastAndIncomplete ? "node-15960_629" : "node-15960_621"}>
      <div className={`content-stretch flex items-center relative shrink-0 ${isCurrent ? "gap-[var(--spacing-6x,6px)]" : "gap-[var(--spacing-4x,4px)]"}`} id={isFirstAndIncomplete ? "node-15960_638" : isMiddleAndCompleted ? "node-16060_699" : isLastAndCompleted ? "node-16060_711" : isFirstAndCompleted ? "node-16060_686" : isLastAndCurrent ? "node-16060_640" : isMiddleAndCurrent ? "node-16060_625" : isFirstAndCurrent ? "node-16060_612" : isLastAndIncomplete ? "node-16060_603" : "node-16052_988"} data-name="Step-style-container">
        <div className={`h-[4px] relative rounded-[var(--radius-full,999px)] shrink-0 w-[56px] ${isMiddleAndCurrent || isLastAndCurrent || isLastAndCompleted || isMiddleAndCompleted ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : position === "First" ? String.raw`bg-[var(--bg-neutral-white,white)] opacity-0` : String.raw`bg-[var(--bg-neutral-white,white)]`}`} id={isFirstAndIncomplete ? "node-16052_966" : isMiddleAndCompleted ? "node-16060_700" : isLastAndCompleted ? "node-16060_712" : isFirstAndCompleted ? "node-16060_687" : isLastAndCurrent ? "node-16060_641" : isMiddleAndCurrent ? "node-16060_626" : isFirstAndCurrent ? "node-16060_613" : isLastAndIncomplete ? "node-16060_604" : "node-16052_989"} data-name="progress-line" />
        <StepBase className={`content-stretch flex gap-[var(--spacing-lg,12px)] items-start relative shrink-0 ${["Current", "Completed"].includes(state) ? "" : "drop-shadow-[0px_4px_16px_rgba(10,13,18,0.08)]"}`} state={state === "Completed" ? "Completed" : isCurrent ? "Current" : undefined} />
        <div className={`h-[4px] relative rounded-[var(--radius-full,999px)] shrink-0 w-[56px] ${state === "Completed" && ["First", "Middle"].includes(position) ? String.raw`bg-[var(--bg-brand-strong,#3079ff)]` : position === "Last" ? String.raw`bg-[var(--bg-neutral-white,white)] opacity-0` : String.raw`bg-[var(--bg-neutral-white,white)]`}`} id={isFirstAndIncomplete ? "node-15960_641" : isMiddleAndCompleted ? "node-16060_702" : isLastAndCompleted ? "node-16060_714" : isFirstAndCompleted ? "node-16060_690" : isLastAndCurrent ? "node-16060_644" : isMiddleAndCurrent ? "node-16060_629" : isFirstAndCurrent ? "node-16060_616" : isLastAndIncomplete ? "node-16060_607" : "node-16052_992"} data-name="progress-line" />
      </div>
      <p className={`${String.raw`[word-break:break-word] font-[family-name:var(--font-family-typeface,"SF_Pro_Display:Medium")] font-[var(--font-weight-medium,normal)] leading-[var(--font-line-height-xs,16px)] relative shrink-0 text-[length:var(--font-size-xs,12px)] text-center w-[90px] `}${isCurrent ? String.raw`text-[color:var(--content-brand-default,#3079ff)]` : String.raw`text-[color:var(--content-neutral-strong,#34404b)]`}`} id={isFirstAndIncomplete ? "node-16052_930" : isMiddleAndCompleted ? "node-16060_703" : isLastAndCompleted ? "node-16060_715" : isFirstAndCompleted ? "node-16060_691" : isLastAndCurrent ? "node-16060_645" : isMiddleAndCurrent ? "node-16060_630" : isFirstAndCurrent ? "node-16060_617" : isLastAndIncomplete ? "node-16060_592" : "node-16060_590"}>
        Step
        <br aria-hidden />
        Title
      </p>
    </div>
  );
}
