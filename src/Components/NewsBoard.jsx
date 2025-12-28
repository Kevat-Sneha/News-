import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';

const NewsBoard = ({category}) => {

  const [articles,setArticles] = useState([]);

  useEffect(() =>{
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=1d8e3d2c9f714cb0acd43ce0b536623d`;
    fetch(url).then(response=> response.json()).then(data=> setArticles(data.articles));
  },[category])
  return (
    <div>
      <h2 className="text-center">Latest<span className="badge bg-danger">News</span></h2>
      {articles?.map((news,index)=>{
        return <NewsItem key={index} title={news.title} description={news.description} src={news.urlToImage} url={news.url}/>
      })}
    </div>
  )
}

export default NewsBoard

// import React, { useEffect, useState } from 'react'
// import NewsItem from './NewsItem'

// const NewsBoard = () => {
//   const [articles, setArticles] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)

//   useEffect(() => {
//     const fetchNews = async () => {
//       try {
//         let url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${
//           import.meta.env.VITE_API_KEY
//         }`
// console.log('url',url)
//         const response = await fetch(url)
//         const data = await response.json()

//         if (data.status !== "ok") {
//           throw new Error(data.message)
//         }

//         setArticles(data.articles)
//       } catch (err) {
//         setError(err.message)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchNews()
//   }, [])

//   if (loading) {
//     return <h3 className="text-center">Loading News...</h3>
//   }

//   if (error) {
//     return <h3 className="text-center text-danger">{error}</h3>
//   }

//   return (
//     <div className="container">
//       <h2 className="text-center my-3">
//         Latest <span className="badge bg-danger">News</span>
//       </h2>

//       <div className="row">
//         {articles.map((news) => (
//           <div className="col-md-4" key={news.url}>
//             <NewsItem
//               title={news.title}
//               description={news.description}
//               src={news.urlToImage}
//               url={news.url}
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default NewsBoard
