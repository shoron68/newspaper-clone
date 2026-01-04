export default function SectionPage({ params }) {
  const { slug } = params
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
      <h1 className="text-[24px] font-bold mb-[16px] capitalize">{decodeURIComponent(slug)}</h1>
      <p className="text-muted-foreground text-[18px] max-w-md">
        This is {decodeURIComponent(slug)} Page.
      </p>
    </div>
  )
}
