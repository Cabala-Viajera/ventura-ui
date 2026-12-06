const MainBlogListSkeleton = ({
  count = 6,
  variant,
}: {
  count?: number
  variant?: 'home'
}) => {
  if (variant === 'home') {
    return (
      <div
        className='mx-auto max-w-editorial px-page-margin py-gutter-xl md:py-section'
        aria-hidden='true'
      >
        <div className='mb-gutter-xl h-12 w-64 max-w-full animate-pulse rounded-md bg-surface-container' />
        <div className='grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-3'>
          {Array.from({ length: count }).map((_, index) => (
            <div
              key={index}
              className='overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest'
            >
              <div className='aspect-[3/2] animate-pulse bg-surface-container' />
              <div className='space-y-gutter-md p-gutter-lg'>
                <div className='h-6 w-3/4 animate-pulse rounded bg-surface-container' />
                <div className='h-12 animate-pulse rounded bg-surface-container' />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center my-10'>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className='w-full max-w-[350px] h-[250px] bg-orange-100 animate-pulse rounded-2xl'
        ></div>
      ))}
    </div>
  )
}

export default MainBlogListSkeleton
