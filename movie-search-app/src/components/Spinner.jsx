export function Spinner() {
  return (
    <div className="flex justify-center py-8" role="status" aria-label="Yuklanmoqda">
      <div
        className="h-11 w-11 animate-spin rounded-full border-[3px] border-[#bfdbfe] border-t-[#2563eb]"
        aria-hidden
      />
    </div>
  )
}
