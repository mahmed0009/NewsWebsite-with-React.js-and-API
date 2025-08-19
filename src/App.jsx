import { useEffect, useState } from 'react'
import './tailwind.css'
import Header from './components/Header'
import NewsCard from './components/NewsCard'

function App() {

  const [news, setnews] = useState({})
  const [search, setsearch] = useState("geo news")
  const [heading, setheading] = useState(true)

  const searchHandler = (searchValue) => {
    setsearch(searchValue)
    setheading(false)
  }

  // This will fetch the data from the api, and will run only first time when reloaded
  useEffect(() => {
    fetch(`https://newsapi.org/v2/everything?q=${search}&from&sortBy=publishedAt&apiKey=89b9e4270e004a83860a30d3f0024601`)
      .then(res => res.json())
      .then(news => {
        setnews(news)
      }).catch((e) => {
        console.log("unable to fetch from api")
      })


  }, [search])


  return (
    <>
      <nav>
        <Header searchHandler={searchHandler} />
      </nav>
      <main>

        {heading ? <h2 className=' text-3xl text-center font-bold m-6'>Search For News</h2> :
          <h2 className=' text-3xl text-center font-bold m-6'>{news.totalResults} results found</h2>
        }

        <div className="newsCards">
          {news.articles?.map(article => (
            <NewsCard
              key={article.url}
              title={article.title}
              newsURL={article.url}
              published={article.publishedAt}
              disc={article.content}
              imgURL={article.urlToImage}
              Author={article.author}
            />
          ))}

        </div>
      </main>
    </>
  )
}

export default App
