import React from 'react'

const NewsCard = (props) => {
    return (
        <div className='NewsCard flex gap-3 m-3 items-center p-5 rounded-2xl hover:bg-gray-200 '>

            <div className="img w-80 h-30 ">
                <img className=' w-80 h-30 object-contain rounded-md' src={props.imgURL} alt=""  />
            </div>

            <div className="content flex flex-col gap-2">

                <h3 className='title text-xl font-bold'>{props.title}</h3>

                <div className="disc">
                    <span>
                        {props.disc}
                    </span>
                    <span className=' ml-2'>
                        <a className=' font-bold underline' href={props.newsURL} target="_blank">
                            View More
                        </a>
                    </span>
                </div>

                <div className="published text-sm">
                    <span className=' font-bold'>Author</span> : {props.Author}
                </div>
                <div className="published text-sm">
                    <span className=' font-bold'>Published at</span> : {props.published}
                </div>

            </div>

        </div>
    )
}

export default NewsCard
