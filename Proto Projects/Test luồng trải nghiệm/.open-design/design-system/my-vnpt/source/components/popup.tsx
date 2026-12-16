// Source: docsite/source/live-contexts/5275-1456.json (node 5275:1456)
type ImageProps = {
  className?: string;
  ratio?: "3:4" | "4:3" | "1:1" | "2:1";
};

export default function Image({ className, ratio = "1:1" }: ImageProps) {
  const is11 = ratio === "1:1";
  const is21 = ratio === "2:1";
  const is34 = ratio === "3:4";
  return (
    <div className={className || `bg-[#ebebf0] content-stretch flex items-center overflow-clip relative ${is34 ? "px-[59px] py-[84px] rounded-[var(--radius-20x,20px)]" : is21 ? "px-[129px] py-[56px] rounded-[var(--radius-20x,20px)]" : is11 ? "p-[26.667px] rounded-[20px]" : "px-[84px] py-[59px] rounded-[var(--radius-20x,20px)]"}`} id={is34 ? "node-5275_1463" : is21 ? "node-5275_1461" : is11 ? "node-5275_1459" : "node-5275_1457"}>
      <div className={`overflow-clip relative shrink-0 ${is11 ? "size-[26.667px]" : "size-[32px]"}`} id={is34 ? "node-5275_1464" : is21 ? "node-5275_1462" : is11 ? "node-5275_1460" : "node-5275_1458"} data-name="Picture">
        <div className="absolute inset-[8.33%]" id={is34 ? "node-I5275_1464-1565_13189" : is21 ? "node-I5275_1462-1565_13189" : is11 ? "node-I5275_1460-1565_13189" : "node-I5275_1458-1565_13189"} data-name="Live area">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={is11 ? imgLiveArea1 : imgLiveArea} />
        </div>
      </div>
    </div>
  );
}
