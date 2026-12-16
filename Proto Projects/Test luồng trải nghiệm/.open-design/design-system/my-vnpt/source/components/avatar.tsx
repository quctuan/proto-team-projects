// Source: docsite/source/live-contexts/4-3739.json (node 4:3739)
type AvatarProps = {
  className?: string;
  size?: "Small 32" | "Default 40" | "Default 48" | "Large 72";
  type?: "Image" | "Default";
};

export default function Avatar({ className, size = "Large 72", type = "Image" }: AvatarProps) {
  const isDefault40AndDefault = size === "Default 40" && type === "Default";
  const isDefault40AndImage = size === "Default 40" && type === "Image";
  const isDefault48AndDefault = size === "Default 48" && type === "Default";
  const isDefault48AndImage = size === "Default 48" && type === "Image";
  const isLarge72AndDefault = size === "Large 72" && type === "Default";
  const isSmall32AndDefault = size === "Small 32" && type === "Default";
  const isSmall32AndImage = size === "Small 32" && type === "Image";
  return (
    <div className={className || `relative ${isLarge72AndDefault ? "size-[72px]" : isDefault48AndDefault ? "size-[48px]" : isDefault40AndDefault ? "size-[40px]" : isSmall32AndDefault ? "size-[32px]" : isSmall32AndImage ? String.raw`overflow-clip rounded-[var(--radius-rounded-circle,999px)] size-[32px]` : isDefault40AndImage ? String.raw`overflow-clip rounded-[var(--radius-rounded-circle,999px)] size-[40px]` : isDefault48AndImage ? String.raw`overflow-clip rounded-[var(--radius-rounded-circle,999px)] size-[48px]` : String.raw`overflow-clip rounded-[var(--radius-rounded-circle,999px)] size-[72px]`}`} id={isLarge72AndDefault ? "node-5858_65" : isDefault48AndDefault ? "node-5858_55" : isDefault40AndDefault ? "node-5858_45" : isSmall32AndDefault ? "node-5858_32" : isSmall32AndImage ? "node-4_3742" : isDefault40AndImage ? "node-2349_359" : isDefault48AndImage ? "node-4_3741" : "node-4_3740"}>
      <img alt="" className={`absolute inset-0 max-w-none size-full ${type === "Default" ? "block" : String.raw`object-cover pointer-events-none rounded-[var(--radius-rounded-circle,999px)]`}`} src={isLarge72AndDefault ? imgSizeLarge72TypeDefault : isDefault48AndDefault ? imgSizeDefault48TypeDefault : isDefault40AndDefault ? imgSizeDefault40TypeDefault : isSmall32AndDefault ? imgSizeSmall32TypeDefault : imgSizeLarge72TypeImage} />
    </div>
  );
}
