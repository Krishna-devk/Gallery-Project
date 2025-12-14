import React from 'react'

const Card = (props) => {
    const e = props.e
    return (
        <div>
            <a href={e.url} target='_blank'>
                <div className='overflow-hidden h-44 w-40 rounded-xl bg-white'>
                    <img
                        src={e.download_url}
                        key={e.id}
                        alt={e.author}
                        className='object-cover h-full w-full'
                    />
                </div>
            </a>
        </div>
    )
}

export default Card