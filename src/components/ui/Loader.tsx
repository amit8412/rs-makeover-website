export default function Loader() {
  return (
    <div role="status" aria-label="Loading" className="flex min-h-[60vh] items-center justify-center">
      <span className="h-9 w-9 animate-spin rounded-full border-2 border-rosegold/30 border-t-rosegold" />
    </div>
  )
}
