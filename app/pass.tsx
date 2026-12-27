type PassProps = {
  plan: string;
  price: string;
  access: string;
  className?: string;
};

export default function Pass({ plan, price, access, className = "" }: PassProps) {
  return (
    <div className={`@container aspect-[5/8] ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[5cqw] border border-white/15 bg-[linear-gradient(115deg,#2b2c2e_0%,#121213_22%,#1b1c1d_48%,#0a0a0a_75%,#1d1e1f_100%)] shadow-[0_40px_80px_rgba(0,0,0,0.75)]">
        <div className="absolute left-1/2 top-[4cqw] h-[4cqw] w-[20cqw] -translate-x-1/2 rounded-full border border-white/10 bg-[#0b0b0b]" />
        <p className="absolute bottom-[7cqw] left-[5cqw] rotate-180 font-logo text-[37cqw] font-bold leading-[0.8] text-[#e9e9e9] [writing-mode:vertical-rl]">GYM24</p>
        <p className="absolute right-[8cqw] top-[16cqw] font-logo text-[6cqw] font-semibold">GYM24</p>
        <div className="absolute bottom-[9cqw] left-[43cqw] right-[8cqw]">
          <p className="font-display text-[6.4cqw] font-medium leading-tight">{plan}</p>
          <p className="mt-[1cqw] font-display text-[4.4cqw] text-white/70">Membership</p>
          <div className="mt-[5cqw] flex justify-between gap-[3cqw] border-t border-white/40 pt-[5cqw]">
            <p className="font-display text-[6cqw] font-medium leading-none">${price}<span className="mt-[2cqw] block font-sans text-[3.4cqw] font-normal text-white/60">per month</span></p>
            <p className="font-display text-[6cqw] font-medium leading-none">{access}<span className="mt-[2cqw] block font-sans text-[3.4cqw] font-normal text-white/60">access</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
