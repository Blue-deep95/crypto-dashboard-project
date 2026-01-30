

export default function FinalList({isLoading,queryData,renderSearches}){
if (!isLoading && queryData.length === 0) {
      return <div
        className='min-h-screen min-w-screen flex justify-center items-center'
      ><h1
        className='text-2xl   text-amber-200 '
      >
          No items match your search
        </h1></div>
    }
    else if (isLoading) {
      return <div
        className='min-h-screen min-w-screen flex justify-center items-center'
      ><h1
        className='text-2xl   text-amber-200 '
      >
          Loading Now...
        </h1></div>
    }
    else {
      return renderSearches
    }
}