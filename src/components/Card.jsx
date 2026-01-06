const styles = {
    maxWidth: '60px',
}

function Card ({name, image, handleClick}) {
    return (
        <div className="card" onClick={handleClick} style={styles}>
            <img 
                src={image}
                alt={name}
                height="50px"
                width="50px"
            />
            <p>{name}</p>
        </div>
    )
}

export default Card;