export function convertImageUrl(originalUrl: string): string {
  // Convert https://enem.dev/2013/questions/135/filename.png 
  // to /exams/2013/questions/135/filename.png
  
  if (!originalUrl || !originalUrl.includes('enem.dev')) {
    return originalUrl
  }
  
  // Extract the path after enem.dev
  const match = originalUrl.match(/enem\.dev\/(.+)/)
  if (match) {
    return `/exams/${match[1]}`
  }
  
  return originalUrl
}

export function convertMarkdownImages(markdown: string): string {
  // Convert ![](https://enem.dev/...) to ![](/exams/...)
  return markdown.replace(
    /!\[([^\]]*)\]\(https:\/\/enem\.dev\/([^)]+)\)/g,
    '![$1](/exams/$2)'
  )
}