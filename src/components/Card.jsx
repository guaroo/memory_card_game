function Card ({name, image, handleClick}) {
    return (
        <div className="card" onClick={handleClick}>
            <img 
                src={image}
                alt={name}
                height="100px"
                width="100px"
            />
            <p>{name}</p>
        </div>
    )
}

export default Card;